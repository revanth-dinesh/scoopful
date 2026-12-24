/**
 * Scoopful event planner (event-planner.html).
 *
 * - Shows which package fits the guest count (Starter, Standard or Premium) and marks that package card.
 * - Copies the answers into hidden fields, so assets/leadform.js sends them with the enquiry.
 * - Builds the "Prefer WhatsApp?" link from the same answers.
 *
 * Without JavaScript the page still shows all three packages and a plain WhatsApp link.
 * No prices, nothing stored, nothing sent until the visitor presses the send button.
 */
(function () {
  'use strict';

  var form = document.getElementById('ep-form');
  if (!form) return;

  var WA = 'https://wa.me/919019414130';
  var DAY = 86400000;
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var NAME = { starter: 'Starter', standard: 'Standard', premium: 'Premium' };
  var SPAN = { starter: 'up to 50 guests', standard: '51 to 150 guests', premium: '151 to 300 guests' };
  var $ = function (id) { return document.getElementById(id); };

  var guests = $('ep-guests'), dateIn = $('ep-date'), dateOpen = $('ep-date-open'), city = $('ep-city');
  var outType = $('ep-type-out'), outDate = $('ep-date-out'), outPkg = $('ep-pkg-out');
  var fit = $('ep-fit'), fitTitle = $('ep-fit-title'), fitSub = $('ep-fit-sub'), fitList = $('ep-fit-list'), fitTip = $('ep-fit-tip');
  var dateNote = $('ep-date-note'), wa = $('ep-wa');
  var cards = document.querySelectorAll('.tier[data-pkg]');
  var tracked = '';
  var timer = 0;

  function pick(n) {
    if (!(n >= 1)) return '';
    if (n <= 50) return 'starter';
    if (n <= 150) return 'standard';
    if (n <= 300) return 'premium';
    return 'custom';
  }

  function ymd(d) {
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
  }

  function parseDate(v) {
    var p = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || '');
    if (!p) return null;
    var d = new Date(+p[1], +p[2] - 1, +p[3]);
    return isNaN(d.getTime()) ? null : d;
  }

  function niceDate(d) { return DAYS[d.getDay()] + ', ' + d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear(); }

  function chosenType() {
    var r = form.querySelector('input[name="occasion"]:checked');
    return r ? r.value : '';
  }

  function tipFor(pkg, n) {
    if (pkg === 'starter' && n > 40) return 'That is close to the top of Starter. If your list could grow, Standard gives you more room.';
    if (pkg === 'standard' && n > 130) return 'That is close to the top of Standard. If your list could grow, Premium gives you more room.';
    if (pkg === 'premium' && n > 270) return 'That is close to the top of Premium. If your list could pass 300, tell us and we will plan it separately.';
    return '';
  }

  function renderFit(pkg, n) {
    fitList.textContent = '';
    fitTip.hidden = true;
    if (pkg === 'custom') {
      fit.setAttribute('data-state', 'custom');
      fitTitle.textContent = 'That is a big one. We plan events above 300 guests one at a time.';
      fitSub.textContent = 'Send your details and we will come back with a plan.';
      return;
    }
    if (!pkg) {
      fit.setAttribute('data-state', 'empty');
      fitTitle.textContent = 'Add your guest count to see the package that fits.';
      fitSub.textContent = 'Starter, Standard and Premium are compared further down the page.';
      return;
    }
    var src = document.querySelector('.tier[data-pkg="' + pkg + '"] ul');
    fit.setAttribute('data-state', 'ready');
    fitTitle.textContent = NAME[pkg] + ' fits ' + SPAN[pkg] + '.';
    fitSub.textContent = 'You said about ' + n + ' guests. This is what ' + NAME[pkg] + ' includes:';
    if (src) fitList.appendChild(src.cloneNode(true));
    var tip = tipFor(pkg, n);
    if (tip) { fitTip.textContent = tip; fitTip.hidden = false; }
  }

  function renderDate() {
    var open = dateOpen.checked;
    dateIn.disabled = open;
    if (open) dateIn.value = '';
    dateNote.textContent = '';
    var d = parseDate(dateIn.value);
    if (!d) return open ? 'Not fixed yet' : '';
    var t = new Date(); t.setHours(0, 0, 0, 0);
    var away = Math.round((d.getTime() - t.getTime()) / DAY);
    if (away < 0) dateNote.textContent = 'That date has passed. Please pick a date from today.';
    else if (away < 7) dateNote.textContent = 'That is under a week away. A week or more is best, but send it anyway and we will tell you plainly whether we can make it.';
    return niceDate(d);
  }

  function whatsapp(type, n, when, pkg) {
    var c = city.value.trim();
    var t = "Hi Scoopful! I'd like to plan an event." +
      (type ? ' Occasion: ' + type + '.' : '') +
      (n >= 1 ? ' Guests: ' + n + '.' : '') +
      (when ? ' Date: ' + when + '.' : '') +
      (c ? ' City: ' + c + '.' : '') +
      (pkg && pkg !== 'custom' ? ' Package that fits: ' + NAME[pkg] + '.' : '') +
      (pkg === 'custom' ? ' Over 300 guests.' : '');
    wa.href = WA + '?text=' + encodeURIComponent(t);
    wa.removeAttribute('data-src-done'); // wa-source.js adds the "(via ...)" line when the link is clicked
  }

  function render() {
    var n = Math.floor(Number(guests.value));
    var pkg = pick(n);
    var type = chosenType();
    var when = renderDate();
    renderFit(pkg, n);
    for (var i = 0; i < cards.length; i++) cards[i].classList.toggle('fit-hit', cards[i].getAttribute('data-pkg') === pkg);
    outType.value = type;
    outDate.value = when;
    outPkg.value = pkg === 'custom' ? 'Over 300 guests, needs its own plan' : (pkg ? NAME[pkg] : '');
    whatsapp(type, n, when, pkg);
    return pkg;
  }

  function track(pkg) {
    if (!pkg || pkg === tracked) return;
    tracked = pkg;
    if (window.scoopfulTrack) window.scoopfulTrack('event_planner_fit', { package_fit: pkg, page_path: location.pathname });
  }

  function later() { clearTimeout(timer); timer = setTimeout(render, 350); }

  guests.addEventListener('input', later);
  guests.addEventListener('change', function () { track(render()); });
  dateIn.addEventListener('change', render);
  dateOpen.addEventListener('change', render);
  city.addEventListener('input', later);
  form.addEventListener('change', function (e) { if (e.target && e.target.name === 'occasion') render(); });
  form.addEventListener('reset', function () { setTimeout(render, 0); });

  // Runs before assets/leadform.js: make sure the hidden fields are current and the guest count is a whole number.
  form.addEventListener('submit', function () {
    var n = Math.floor(Number(guests.value));
    guests.value = n >= 1 ? String(n) : '';
    render();
  }, true);

  dateIn.min = ymd(new Date());
  render();
})();
