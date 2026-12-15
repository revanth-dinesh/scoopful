/**
 * Scoopful partner fit form (partner.html).
 *
 * One short form for every kind of partner: pick what you want to do, answer three quick
 * questions for that path, leave contact details. Posts to web3forms (key in assets/config.js) with
 * the same subject format the other partner forms use, so the lead sweep treats it like any other
 * website enquiry. If the service is down or no key is set, the details go to WhatsApp pre-filled.
 */
(function () {
  'use strict';
  var WA = 'https://wa.me/919019414130';
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE = /^(\+?91[\s-]?)?[6-9]\d{9}$/;

  var PATHS = {
    franchise: {
      topic: 'Franchise', type: 'franchise', page: 'franchise.html', name: 'Franchise',
      fit: 'A Scoopful franchise: founding counters, FOCO and FOFO parlours.',
      qs: [
        ['Do you have a site?', ['Not yet', 'Yes, 500–999 sq ft', 'Yes, 1,000 sq ft or more']],
        ['Model you are leaning towards', ['Not sure yet', 'Founding: food court counter', 'Founding: QSR scoop bar', 'FOCO parlour', 'FOFO parlour']],
        ['When would you like to start?', ['Within 3 months', 'In 3 to 6 months', 'After 6 months', 'Just exploring']]
      ]
    },
    cafe: {
      topic: 'Cafe Programme', type: 'cafe_programme', page: 'cafe-partnership.html', name: 'Café partnership programme',
      fit: 'The café programme: Scoopful ice cream in your café, on a revenue-share model.',
      qs: [
        ['How many outlets do you run?', ['1', '2 to 5', '6 or more']],
        ['Do you serve ice cream today?', ['No', 'Yes, bought in', 'Yes, our own']],
        ['Freezer space for a branded freezer?', ['Yes', 'Can arrange', 'Not sure']]
      ]
    },
    horeca: {
      topic: 'HORECA Supply', type: 'horeca', page: 'horeca.html', name: 'HORECA supply',
      fit: 'Bulk supply: ice cream in 4 L tubs for hotels, restaurants and caterers.',
      qs: [
        ['What kind of business?', ['Hotel', 'Restaurant', 'Caterer', 'Other']],
        ['Roughly how much ice cream a month?', ['Under 20 L', '20 to 100 L', 'More than 100 L', 'Not sure']],
        ['Where would we deliver?', ['Bengaluru', 'Elsewhere in Karnataka', 'Another state']]
      ]
    },
    whitelabel: {
      topic: 'White Label', type: 'white_label', page: 'white-label.html', name: 'White label',
      fit: 'White label: your brand on Scoopful ice cream, made to order.',
      qs: [
        ['Do you have a brand already?', ['Yes, running', 'Yes, not launched yet', 'Planning one']],
        ['First batch you have in mind', ['500 L (minimum)', '500–1,000 L', 'More than 1,000 L', 'Not sure yet']],
        ['Launch timing', ['Within 3 months', 'In 3 to 6 months', 'Just exploring']]
      ]
    },
    distributor: {
      topic: 'Distributor', type: 'distributor', page: 'distributor.html', name: 'Distribution',
      fit: 'The distributor programme: Scoopful in your territory.',
      qs: [
        ['Cold chain today?', ['Own cold storage and vehicles', 'Can arrange', 'Not yet']],
        ['What do you distribute now?', ['Dairy or FMCG', 'Frozen foods', 'Food and beverage', 'Something else']],
        ['How soon would you start?', ['Within 3 months', 'In 3 to 6 months', 'Just exploring']]
      ]
    },
    events: {
      topic: 'B2B Corporate and Events', type: 'b2b', page: 'b2b.html', name: 'Corporate and events',
      fit: 'Corporate and events: gifting, office parties and live scoop stations.',
      qs: [
        ['Type of event', ['Corporate gifting', 'Office party', 'Launch', 'Wedding or private party', 'Community event']],
        ['Number of guests', ['Under 50', '50 to 200', 'More than 200', 'Not sure']],
        ['When is it?', ['Within 2 weeks', 'Within 2 months', 'Later', 'Date not fixed']]
      ]
    }
  };

  var form = document.getElementById('pq');
  if (!form) return;
  var more = document.getElementById('pq-more');
  var box = document.getElementById('pq-qs');
  var status = form.querySelector('.form-status');
  var result = document.getElementById('pq-result');

  function keyReady() {
    var k = (window.SCOOPFUL_CONFIG || {}).WEB3FORMS_KEY || '';
    return k && k.indexOf('YOUR_ACCESS') === -1 ? k : '';
  }
  function say(msg, kind) { status.textContent = msg; status.className = 'form-status ' + kind; }
  function setErr(input, msg) {
    var err = form.querySelector('#' + input.id + '-err');
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) { err.textContent = msg || ''; err.hidden = !msg; }
  }
  function track(method, type) {
    if (window.scoopfulTrack) window.scoopfulTrack('generate_lead', { lead_type: type, method: method, placement: 'partner_fit', page_path: location.pathname });
  }

  function chosen() {
    var r = form.querySelector('input[name="path"]:checked');
    return r ? PATHS[r.value] : null;
  }

  function renderQuestions(p) {
    box.innerHTML = '';
    p.qs.forEach(function (q, i) {
      var id = 'pq-q' + (i + 1);
      var wrap = document.createElement('div');
      wrap.className = 'fld';
      var label = document.createElement('label'); label.setAttribute('for', id); label.textContent = q[0];
      var sel = document.createElement('select'); sel.id = id; sel.name = id; sel.setAttribute('data-q', ''); sel.setAttribute('data-label', q[0]);
      var o0 = document.createElement('option'); o0.value = ''; o0.textContent = 'Select one'; sel.appendChild(o0);
      q[1].forEach(function (t) { var o = document.createElement('option'); o.textContent = t; sel.appendChild(o); });
      wrap.appendChild(label); wrap.appendChild(sel);
      box.appendChild(wrap);
    });
    more.hidden = false;
  }

  Array.prototype.forEach.call(form.querySelectorAll('input[name="path"]'), function (r) {
    r.addEventListener('change', function () {
      var p = chosen();
      if (p) { renderQuestions(p); var e = form.querySelector('#pq-path-err'); if (e) e.hidden = true; }
    });
  });

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    var f = form.elements;
    if (f.website && f.website.value) { say('Thanks. We will be in touch.', 'success'); return; } // honeypot

    var p = chosen();
    var pathErr = document.getElementById('pq-path-err');
    if (!p) { if (pathErr) { pathErr.textContent = 'Please pick one to start.'; pathErr.hidden = false; } say('Please pick what you want to do first.', 'error'); return; }

    var contact = f.contact.value.trim();
    var digits = contact.replace(/[\s-]/g, '');
    var ok = true;
    function check(input, valid, msg) { setErr(input, valid ? '' : msg); if (!valid) ok = false; }
    check(f.name, f.name.value.trim().length >= 2, 'Please enter your name.');
    check(f.contact, EMAIL.test(contact) || PHONE.test(digits), 'Please enter a valid email or 10-digit mobile number.');
    check(f.city, f.city.value.trim().length >= 2, 'Please tell us your city.');
    if (!ok) { say('Please fix the highlighted fields.', 'error'); var first = form.querySelector('[aria-invalid="true"]'); if (first) first.focus(); return; }

    var answers = [];
    Array.prototype.forEach.call(form.querySelectorAll('[data-q]'), function (q) {
      if (q.value) answers.push({ label: q.getAttribute('data-label'), value: q.value });
    });
    var note = f.message ? f.message.value.trim() : '';
    var src = window.scoopfulSource ? window.scoopfulSource(form) : '';
    var lines = 'Hi Scoopful! ' + p.topic + ' enquiry from ' + f.name.value.trim() + ' (' + contact + '), ' + f.city.value.trim() + '.' +
      answers.map(function (a) { return ' ' + a.label + ': ' + a.value + '.'; }).join('') +
      (note ? ' ' + note : '') + (src ? '\n' + src : '');
    var waUrl = WA + '?text=' + encodeURIComponent(lines);

    function done(method) {
      form.hidden = true;
      document.getElementById('pq-res-name').textContent = f.name.value.trim().split(/\s+/)[0];
      document.getElementById('pq-res-fit').textContent = p.fit;
      var a = document.getElementById('pq-res-page'); a.href = p.page; a.textContent = 'Read about ' + p.name.toLowerCase();
      result.hidden = false; result.scrollIntoView({ behavior: 'smooth', block: 'start' });
      track(method, p.type);
    }

    var key = keyReady();
    if (!key) {
      window.open(waUrl, '_blank', 'noopener');
      done('whatsapp_fallback');
      document.getElementById('pq-res-wa').textContent = 'WhatsApp should have opened with your details. Just press send there.';
      return;
    }
    var btn = form.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    try {
      var payload = {
        access_key: key, subject: 'Scoopful website: ' + p.topic + ' enquiry', from_name: 'Scoopful website', topic: p.topic,
        name: f.name.value.trim(), contact: contact, city: f.city.value.trim(), message: note,
        page: window.scoopfulPagePath ? window.scoopfulPagePath() : location.pathname,
        came_from: window.scoopfulOrigin ? (window.scoopfulOrigin() || 'direct') : 'direct', form: 'partner fit'
      };
      answers.forEach(function (a) { payload[a.label] = a.value; });
      var res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error('submit failed');
      done('form');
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
})();
