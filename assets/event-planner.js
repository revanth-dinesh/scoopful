/**
 * Scoopful event planner (event-planner.html).
 *
 * - Shows which package fits the guest count (Starter, Standard or Premium) and marks that package card.
 * - Adds up the fee line by line (ice cream, team, transport) for that guest count, with scoops or with sundaes.
 * - Copies the answers and the fee shown into hidden fields, so assets/leadform.js sends them with the enquiry.
 * - Builds the "Prefer WhatsApp?" link from the same answers.
 *
 * Guest limits, team sizes and rates are read from the page itself (data attributes written by the page generator),
 * so there is one place to change them. Without JavaScript the page still shows all three packages with their fee
 * breakup and a plain WhatsApp link. Nothing is stored, nothing is sent until the visitor presses the send button.
 */
(function () {
  'use strict';

  var form = document.getElementById('ep-form');
  if (!form) return;

  var WA = 'https://wa.me/919019414130';
  var DAY = 86400000;
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var $ = function (id) { return document.getElementById(id); };
  var num = function (el, attr) { return Number(el.getAttribute(attr)) || 0; };

  var guests = $('ep-guests'), dateIn = $('ep-date'), dateOpen = $('ep-date-open'), city = $('ep-city'), serv = $('ep-serv');
  var outType = $('ep-type-out'), outDate = $('ep-date-out'), outPkg = $('ep-pkg-out'), outFee = $('ep-fee-out');
  var fit = $('ep-fit'), fitTitle = $('ep-fit-title'), fitSub = $('ep-fit-sub'), fitList = $('ep-fit-list'), fitTip = $('ep-fit-tip');
  var fee = $('ep-fee'), feeLive = $('ep-fee-live');
  var dateNote = $('ep-date-note'), wa = $('ep-wa');
  var cards = document.querySelectorAll('.tier[data-pkg]');
  var tracked = '';
  var timer = 0;

  // packages, smallest first, and the rates, as written into the page
  var PK = [];
  Array.prototype.forEach.call(cards, function (c) {
    PK.push({ key: c.getAttribute('data-pkg'), name: c.getAttribute('data-name'), hi: num(c, 'data-hi'), team: num(c, 'data-team'), span: c.getAttribute('data-span') });
  });
  if (!PK.length || !fee || !serv) return;
  var RATE = { scoop: num(fee, 'data-scoop'), sundae: num(fee, 'data-sundae'), transport: num(fee, 'data-transport'), staff: num(fee, 'data-staff') };
  var TOP = PK[PK.length - 1].hi;

  function pkgOf(key) {
    for (var i = 0; i < PK.length; i++) if (PK[i].key === key) return PK[i];
    return null;
  }

  function pick(n) {
    if (!(n >= 1)) return '';
    for (var i = 0; i < PK.length; i++) if (n <= PK[i].hi) return PK[i].key;
    return 'custom';
  }

  // rupees with Indian digit grouping, e.g. 11500 -> "₹11,500"
  function inr(n) {
    var s = String(Math.round(n)), last = s.slice(-3), rest = s.slice(0, -3);
    if (rest) last = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last;
    return '\u20B9' + last;
  }

  function servings() {
    var s = Math.floor(Number(serv.value));
    return s >= 1 ? s : 1;
  }

  function feeFor(p, n, s) {
    var count = n * s, team = p.team * RATE.staff;
    return {
      count: count,
      iceScoops: count * RATE.scoop,
      iceSundaes: count * RATE.sundae,
      team: team,
      transport: RATE.transport,
      totalScoops: count * RATE.scoop + team + RATE.transport,
      totalSundaes: count * RATE.sundae + team + RATE.transport
    };
  }

  function each(s) { return s + (s === 1 ? ' serving' : ' servings') + ' each'; }

  function feeSentence(p, n, s) {
    var f = feeFor(p, n, s);
    return inr(f.totalScoops) + ' with scoops or ' + inr(f.totalSundaes) + ' with sundaes';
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

  function set(id, text) { $(id).textContent = text; }

  function tipFor(pkg, n) {
    for (var i = 0; i < PK.length; i++) {
      if (PK[i].key !== pkg) continue;
      if (n <= PK[i].hi * 0.9) return '';
      var next = PK[i + 1];
      return 'That is close to the top of ' + PK[i].name + '. ' + (next
        ? 'If your list could grow, ' + next.name + ' gives you more room.'
        : 'If your list could pass ' + PK[i].hi + ', tell us and we will plan it separately.');
    }
    return '';
  }

  function renderFee(p, n, s) {
    var f = feeFor(p, n, s);
    set('ep-fee-ice-sub', f.count + (f.count === 1 ? ' serving' : ' servings') + (s > 1 ? ' (' + n + ' \u00D7 ' + s + ')' : ''));
    set('ep-fee-ice-s', inr(f.iceScoops));
    set('ep-fee-ice-d', inr(f.iceSundaes));
    set('ep-fee-team-sub', p.team + ' \u00D7 ' + inr(RATE.staff) + ' each');
    set('ep-fee-team-s', inr(f.team));
    set('ep-fee-team-d', inr(f.team));
    set('ep-fee-tr-s', inr(f.transport));
    set('ep-fee-tr-d', inr(f.transport));
    set('ep-fee-tot-s', inr(f.totalScoops));
    set('ep-fee-tot-d', inr(f.totalSundaes));
    feeLive.textContent = 'Estimated total for ' + n + ' guests: ' + feeSentence(p, n, s) + '.';
    fee.hidden = false;
  }

  function renderFit(pkg, n, s) {
    fitList.textContent = '';
    fitTip.hidden = true;
    fee.hidden = true;
    feeLive.textContent = '';
    var p = pkgOf(pkg);
    if (pkg === 'custom') {
      fit.setAttribute('data-state', 'custom');
      fitTitle.textContent = 'That is a big one. We plan events above ' + TOP + ' guests one at a time.';
      fitSub.textContent = 'Send your details and we will come back with a plan and a quote.';
      return;
    }
    if (!p) {
      fit.setAttribute('data-state', 'empty');
      fitTitle.textContent = 'Add your guest count to see the package that fits.';
      fitSub.textContent = 'Starter, Standard and Premium are compared further down the page.';
      return;
    }
    var src = document.querySelector('.tier[data-pkg="' + pkg + '"] ul');
    fit.setAttribute('data-state', 'ready');
    fitTitle.textContent = p.name + ' fits ' + p.span + '.';
    fitSub.textContent = 'You said about ' + n + ' guests. This is what ' + p.name + ' includes:';
    if (src) fitList.appendChild(src.cloneNode(true));
    var tip = tipFor(pkg, n);
    if (tip) { fitTip.textContent = tip; fitTip.hidden = false; }
    renderFee(p, n, s);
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

  function whatsapp(type, n, when, pkg, s) {
    var c = city.value.trim();
    var p = pkgOf(pkg);
    var t = "Hi Scoopful! I'd like to plan an event." +
      (type ? ' Occasion: ' + type + '.' : '') +
      (n >= 1 ? ' Guests: ' + n + '.' : '') +
      (when ? ' Date: ' + when + '.' : '') +
      (c ? ' City: ' + c + '.' : '') +
      (p ? ' Package that fits: ' + p.name + '.' : '') +
      (p ? ' Estimate shown (' + each(s) + '): ' + feeSentence(p, n, s) + '.' : '') +
      (pkg === 'custom' ? ' Over ' + TOP + ' guests.' : '');
    wa.href = WA + '?text=' + encodeURIComponent(t);
    wa.removeAttribute('data-src-done'); // wa-source.js adds the "(via ...)" line when the link is clicked
  }

  function render() {
    var n = Math.floor(Number(guests.value));
    var pkg = pick(n);
    var s = servings();
    var p = pkgOf(pkg);
    var type = chosenType();
    var when = renderDate();
    renderFit(pkg, n, s);
    for (var i = 0; i < cards.length; i++) cards[i].classList.toggle('fit-hit', cards[i].getAttribute('data-pkg') === pkg);
    outType.value = type;
    outDate.value = when;
    outPkg.value = pkg === 'custom' ? 'Over ' + TOP + ' guests, needs its own plan' : (p ? p.name : '');
    outFee.value = p ? p.name + ', ' + n + ' guests, ' + each(s) + ': ' + feeSentence(p, n, s) : '';
    whatsapp(type, n, when, pkg, s);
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
  serv.addEventListener('change', render);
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
