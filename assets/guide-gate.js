/**
 * Scoopful franchise guides: ask for a name and a way to reach you, then start the download.
 *
 * Any link with a data-guide="..." attribute opens a small form. On submit the details go to
 * web3forms (key in assets/config.js) under the subject "Scoopful website: Franchise guide download
 * enquiry", and the PDF download starts. If the form service is down the download still starts, so
 * nobody is blocked. Without JavaScript the links simply download. It is a soft gate: the PDFs
 * remain ordinary files on the site.
 */
(function () {
  'use strict';
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE = /^(\+?91[\s-]?)?[6-9]\d{9}$/;
  if (typeof HTMLDialogElement === 'undefined') return;

  var links = document.querySelectorAll('a[data-guide]');
  if (!links.length) return;

  var css = document.createElement('style');
  css.textContent =
    'dialog.gg{border:0;border-radius:22px;padding:0;max-width:min(460px,calc(100vw - 32px));width:100%;background:#fff;color:#2b1a14;box-shadow:0 24px 80px rgba(36,18,9,.35)}' +
    'dialog.gg::backdrop{background:rgba(36,18,9,.55)}' +
    '.gg form{display:grid;gap:14px;padding:26px;border:0;border-radius:0;background:transparent}' +
    '.gg h2{margin:0;font-size:24px;line-height:1.15}' +
    '.gg p{margin:0;font-size:15px;color:#6b5a4e}' +
    '.gg .gg-f{display:grid;gap:6px}' +
    '.gg label{font-size:14px;font-weight:600;display:block}' +
    '.gg input{width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:12px 14px;border:1.5px solid #d5c6df;border-radius:12px;background:#fff}' +
    '.gg input[aria-invalid="true"]{border-color:#a3224a}' +
    '.gg .gg-e{color:#a3224a;font-size:13.5px;margin:0}' +
    '.gg .gg-row{display:flex;gap:12px;align-items:center;flex-wrap:wrap}' +
    '.gg .gg-x{background:none;border:0;font:inherit;font-size:14px;text-decoration:underline;cursor:pointer;color:inherit;padding:8px}' +
    '.gg .gg-s{font-size:14.5px;min-height:20px}.gg .gg-s a{text-decoration:underline;font-weight:600}' +
    '.gg .hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}';
  document.head.appendChild(css);

  var dlg = document.createElement('dialog');
  dlg.className = 'gg';
  dlg.setAttribute('aria-labelledby', 'gg-title');
  dlg.innerHTML =
    '<form novalidate>' +
    '<h2 id="gg-title">Get the guide</h2>' +
    '<p id="gg-what"></p>' +
    '<div class="gg-f"><label for="gg-name">Your name *</label><input id="gg-name" name="name" type="text" autocomplete="name" required><p class="gg-e" id="gg-name-e" hidden></p></div>' +
    '<div class="gg-f"><label for="gg-contact">Mobile number or email *</label><input id="gg-contact" name="contact" type="text" autocomplete="tel" required><p class="gg-e" id="gg-contact-e" hidden></p></div>' +
    '<div class="gg-f"><label for="gg-city">City *</label><input id="gg-city" name="city" type="text" autocomplete="address-level2" required><p class="gg-e" id="gg-city-e" hidden></p></div>' +
    '<div class="hp" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>' +
    '<div class="gg-row"><button class="btn btn-gold" type="submit">Send and download</button><button class="gg-x" type="button">Not now</button></div>' +
    '<div class="gg-s" role="status" aria-live="polite"></div>' +
    '<p style="font-size:13px">Your details go only to the Scoopful team, who may follow up on WhatsApp or by phone.</p>' +
    '</form>';
  document.body.appendChild(dlg);

  var form = dlg.querySelector('form');
  var statusEl = dlg.querySelector('.gg-s');
  var current = null;

  function keyReady() {
    var k = (window.SCOOPFUL_CONFIG || {}).WEB3FORMS_KEY || '';
    return k && k.indexOf('YOUR_ACCESS') === -1 ? k : '';
  }
  function err(id, msg) {
    var input = form.querySelector('#' + id), e = form.querySelector('#' + id + '-e');
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    e.textContent = msg || ''; e.hidden = !msg;
  }
  function startDownload(a) {
    var t = document.createElement('a');
    t.href = a.getAttribute('href'); t.setAttribute('download', ''); t.style.display = 'none';
    document.body.appendChild(t); t.click(); document.body.removeChild(t);
  }
  function remembered() { try { return sessionStorage.getItem('sf_guide_ok') === '1'; } catch (e) { return false; } }
  function remember() { try { sessionStorage.setItem('sf_guide_ok', '1'); } catch (e) {} }

  Array.prototype.forEach.call(links, function (a) {
    a.addEventListener('click', function (ev) {
      if (remembered()) return; // already left details this visit: let the download run
      ev.preventDefault();
      current = a;
      dlg.querySelector('#gg-what').textContent = a.getAttribute('data-guide') + ' (PDF). Leave your details and the download starts straight away.';
      statusEl.textContent = '';
      dlg.showModal();
      form.querySelector('#gg-name').focus();
    });
  });
  dlg.querySelector('.gg-x').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (ev) { if (ev.target === dlg) dlg.close(); });

  form.addEventListener('submit', async function (ev) {
    ev.preventDefault();
    var f = form.elements;
    if (f.website && f.website.value) { dlg.close(); if (current) startDownload(current); return; } // honeypot
    var contact = f.contact.value.trim(), digits = contact.replace(/[\s-]/g, ''), ok = true;
    function check(id, valid, msg) { err(id, valid ? '' : msg); if (!valid) ok = false; }
    check('gg-name', f.name.value.trim().length >= 2, 'Please enter your name.');
    check('gg-contact', EMAIL.test(contact) || PHONE.test(digits), 'Please enter a valid email or 10-digit mobile number.');
    check('gg-city', f.city.value.trim().length >= 2, 'Please tell us your city.');
    if (!ok) return;

    var what = current ? current.getAttribute('data-guide') : 'Franchise guide';
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    var key = keyReady();
    try {
      if (key) {
        var res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            access_key: key, subject: 'Scoopful website: Franchise guide download enquiry', from_name: 'Scoopful website',
            topic: 'Franchise guide download', name: f.name.value.trim(), contact: contact, city: f.city.value.trim(),
            message: 'Downloaded: ' + what,
            page: window.scoopfulPagePath ? window.scoopfulPagePath() : location.pathname,
            came_from: window.scoopfulOrigin ? (window.scoopfulOrigin() || 'direct') : 'direct', form: 'guide gate'
          })
        });
        if (!res.ok) throw new Error('submit failed');
      }
      if (window.scoopfulTrack) window.scoopfulTrack('generate_lead', { lead_type: 'franchise', method: 'guide_download', placement: 'guide_gate', page_path: location.pathname });
    } catch (e) {
      // the form service failed: do not block the download
    }
    remember();
    statusEl.textContent = 'Thanks. Your download is starting.';
    if (current) startDownload(current);
    setTimeout(function () { dlg.close(); btn.disabled = false; form.reset(); }, 1200);
  });
})();
