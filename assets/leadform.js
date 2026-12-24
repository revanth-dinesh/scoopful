/**
 * Scoopful enquiry forms (partner pages). One script drives every <form class="lead-form">.
 *
 * - Validates, then posts to web3forms when WEB3FORMS_KEY is set (assets/config.js).
 * - With no key, or if the service fails, the enquiry goes to WhatsApp pre-filled, so no lead is lost.
 * - Reports a GA4 "generate_lead" event (only when the visitor accepted cookies and a GA4 ID is set).
 */
(function () {
  'use strict';
  var WA = 'https://wa.me/919019414130';
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE = /^(\+?91[\s-]?)?[6-9]\d{9}$/;

  function keyReady() {
    var k = (window.SCOOPFUL_CONFIG || {}).WEB3FORMS_KEY || '';
    return k && k.indexOf('YOUR_ACCESS') === -1 ? k : '';
  }

  function init(form) {
    var status = form.querySelector('.form-status');
    var topic = form.getAttribute('data-topic') || 'Partnership';
    var leadType = form.getAttribute('data-lead-type') || 'general';

    function setErr(input, msg) {
      var err = form.querySelector('#' + input.id + '-err');
      var bad = !!msg;
      input.setAttribute('aria-invalid', bad ? 'true' : 'false');
      if (err) { err.textContent = msg || ''; err.hidden = !bad; }
    }
    function say(msg, kind) {
      status.textContent = msg;
      status.className = 'form-status ' + kind;
    }
    function track(method) {
      if (window.scoopfulTrack) window.scoopfulTrack('generate_lead', { lead_type: leadType, method: method, placement: 'enquiry_form', page_path: location.pathname });
    }

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      var f = form.elements;
      if (f.website && f.website.value) { say('Thanks. We will be in touch.', 'success'); return; } // honeypot: bots fill every field

      var contact = f.contact.value.trim();
      var digits = contact.replace(/[\s-]/g, '');
      var ok = true;
      function check(input, valid, msg) { setErr(input, valid ? '' : msg); if (!valid) ok = false; }
      check(f.name, f.name.value.trim().length >= 2, 'Please enter your name.');
      check(f.contact, EMAIL.test(contact) || PHONE.test(digits), 'Please enter a valid email or 10-digit mobile number.');
      check(f.city, f.city.value.trim().length >= 2, 'Please tell us your city.');
      Array.prototype.forEach.call(form.querySelectorAll('[data-q][required]'), function (q) { check(q, q.value !== '', q.getAttribute('data-required-msg') || 'Please choose one.'); });
      if (!ok) { say('Please fix the highlighted fields.', 'error'); var first = form.querySelector('[aria-invalid="true"]'); if (first) first.focus(); return; }

      var qs = [];
      Array.prototype.forEach.call(form.querySelectorAll('[data-q]'), function (q) {
        if (q.value.trim()) qs.push({ label: q.getAttribute('data-label') || q.name, value: q.value.trim() });
      });
      var biz = f.business ? f.business.value.trim() : '';
      var msg = f.message ? f.message.value.trim() : '';
      var lines = 'Hi Scoopful! ' + topic + ' enquiry from ' + f.name.value.trim() + ' (' + contact + '), ' + f.city.value.trim() + '.' +
        (biz ? ' Business: ' + biz + '.' : '') +
        qs.map(function (q) { return ' ' + q.label + ': ' + q.value + '.'; }).join('') +
        (msg ? ' ' + msg : '') +
        (window.scoopfulSource ? '\n' + window.scoopfulSource(form) : '');
      var waUrl = WA + '?text=' + encodeURIComponent(lines);

      var key = keyReady();
      if (!key) {
        window.open(waUrl, '_blank', 'noopener'); // opened inside the click so browsers don't block it
        say('Opening WhatsApp with your details. Just press send there.', 'success');
        track('whatsapp_fallback');
        form.reset();
        return;
      }

      var btn = form.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;
      try {
        var payload = { access_key: key, subject: 'Scoopful website: ' + topic + ' enquiry', from_name: 'Scoopful website', topic: topic, name: f.name.value.trim(), contact: contact, city: f.city.value.trim(), business: biz, message: msg, page: window.scoopfulPagePath ? window.scoopfulPagePath() : location.pathname, came_from: window.scoopfulOrigin ? (window.scoopfulOrigin() || 'direct') : 'direct' };
        qs.forEach(function (q) { payload[q.label] = q.value; });
        var res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload) });
        if (!res.ok) throw new Error('submit failed');
        say('Thanks. We have your enquiry and will reply shortly.', 'success');
        track('form');
        form.reset();
      } catch (err) {
        status.textContent = "We couldn't send that just now. ";
        var a = document.createElement('a');
        a.href = waUrl; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Send it on WhatsApp instead';
        status.appendChild(a);
        status.className = 'form-status error';
      } finally {
        if (btn) btn.disabled = false;
      }
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll('form.lead-form'), init);
})();
