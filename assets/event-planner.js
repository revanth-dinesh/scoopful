/**
 * Scoopful event planner (event-planner.html).
 *
 * - Shows which package fits the guest count (Starter, Standard or Premium; a wedding or large-event setup above 500 guests,
 *   with a fixed team and one vehicle and no time limit on service)
 *   and marks that package card. Under the minimum guest count it shows no fee and asks the visitor to reach out.
 * - Adds up the fee line by line (ice cream, team, transport) for that guest count, with scoops or with sundaes,
 *   then GST as separate lines (one rate on ice cream, one on the team and transport), then the total payable.
 * - Copies the answers and the fee shown into hidden fields, so assets/leadform.js sends them with the enquiry.
 * - Builds the "Prefer WhatsApp?" link from the same answers.
 *
 * Guest limits, team sizes, rates, GST rates and sizing rules are read from the page itself (data attributes written by
 * the page generator), so there is one place to change them. Without JavaScript the page still shows every package and
 * wedding card with its fee breakup and a plain WhatsApp link. Nothing is stored, nothing is sent until the visitor
 * presses the send button.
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
  var fit = $('ep-fit'), fitKicker = $('ep-fit-kicker'), fitTitle = $('ep-fit-title'), fitSub = $('ep-fit-sub'), fitList = $('ep-fit-list'), fitTip = $('ep-fit-tip');
  var fee = $('ep-fee'), feeLive = $('ep-fee-live'), largeTpl = $('ep-large-tpl');
  var dateNote = $('ep-date-note'), wa = $('ep-wa');
  var cards = document.querySelectorAll('.tier[data-pkg]');
  var weds = document.querySelectorAll('.tier[data-wed]');
  var tracked = '';
  var timer = 0;

  // packages, smallest first, and the rates, as written into the page
  var PK = [];
  Array.prototype.forEach.call(cards, function (c) {
    PK.push({ key: c.getAttribute('data-pkg'), name: c.getAttribute('data-name'), hi: num(c, 'data-hi'), team: num(c, 'data-team'), span: c.getAttribute('data-span') });
  });
  if (!PK.length || !fee || !serv) return;
  var R = {
    scoop: num(fee, 'data-scoop'), sundae: num(fee, 'data-sundae'), transport: num(fee, 'data-transport'), staff: num(fee, 'data-staff'),
    gstIce: num(fee, 'data-gst-ice'), gstSvc: num(fee, 'data-gst-svc'),
    staffLarge: num(fee, 'data-staff-large'), transportLarge: num(fee, 'data-transport-large'),
    largeTeam: num(fee, 'data-large-team') || 1, largeTrucks: num(fee, 'data-large-trucks') || 1,
    min: num(fee, 'data-min'), perTeam: num(fee, 'data-per-team') || 1, perTruck: num(fee, 'data-per-truck') || 1, top: num(fee, 'data-top')
  };
  // wedding cards, smallest first (each card is priced at its own guest count and applies from that count up)
  var WED = [];
  Array.prototype.forEach.call(weds, function (c) { WED.push(num(c, 'data-wed')); });
  WED.sort(function (a, b) { return a - b; });
  var LARGE = { key: 'large', name: 'Wedding and large-event setup', team: 1 };

  function pkgOf(key) {
    if (key === 'large') return LARGE;
    for (var i = 0; i < PK.length; i++) if (PK[i].key === key) return PK[i];
    return null;
  }

  function pick(n) {
    if (!(n >= 1)) return '';
    if (n < R.min) return 'below';
    for (var i = 0; i < PK.length; i++) if (n <= PK[i].hi) return PK[i].key;
    return n <= R.top ? 'large' : 'custom';
  }

  // digits with Indian grouping, e.g. 1100000 -> "11,00,000"
  function group(n) {
    var s = String(Math.round(n)), last = s.slice(-3), rest = s.slice(0, -3);
    if (rest) last = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last;
    return last;
  }

  function inr(n) { return '\u20B9' + group(n); }

  function servings() {
    var s = Math.floor(Number(serv.value));
    return s >= 1 ? s : 1;
  }

  // GST in whole rupees, half a rupee rounds up
  function gstOn(amount, pct) { return Math.floor((amount * pct + 50) / 100); }

  // Packages (500 guests and under): one team member for each perTeam servings (never fewer than the package includes) and
  // one vehicle for each perTruck servings. Weddings and large events: a fixed team and one vehicle, at their own rates.
  function feeFor(p, n, s) {
    var count = n * s;
    var large = p.key === 'large';
    var team = large ? R.largeTeam : Math.max(p.team, Math.ceil(count / R.perTeam));
    var trucks = large ? R.largeTrucks : Math.max(1, Math.ceil(count / R.perTruck));
    var staffRate = large ? R.staffLarge : R.staff, trRate = large ? R.transportLarge : R.transport;
    var teamFee = team * staffRate, trFee = trucks * trRate, svc = teamFee + trFee;
    var iceS = count * R.scoop, iceD = count * R.sundae;
    var giS = gstOn(iceS, R.gstIce), giD = gstOn(iceD, R.gstIce), gs = gstOn(svc, R.gstSvc);
    return {
      count: count, team: team, trucks: trucks, staffRate: staffRate, trRate: trRate, teamFee: teamFee, trFee: trFee,
      iceS: iceS, iceD: iceD,
      subS: iceS + svc, subD: iceD + svc,
      giS: giS, giD: giD, gs: gs,
      totS: iceS + svc + giS + gs, totD: iceD + svc + giD + gs
    };
  }

  function each(s) { return s + (s === 1 ? ' serving' : ' servings') + ' each'; }

  function feeSentence(f) {
    return inr(f.totS) + ' with scoops or ' + inr(f.totD) + ' with sundaes, GST included';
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
        : 'If your list could pass ' + group(PK[i].hi) + ', the wedding and large-event setup applies, with a team of ' + R.largeTeam + ' and no time limit on service.');
    }
    return '';
  }

  function renderFee(p, n, s) {
    var f = feeFor(p, n, s);
    set('ep-fee-ice-sub', group(f.count) + (f.count === 1 ? ' serving' : ' servings') + (s > 1 ? ' (' + group(n) + ' \u00D7 ' + s + ')' : ''));
    set('ep-fee-ice-s', inr(f.iceS));
    set('ep-fee-ice-d', inr(f.iceD));
    set('ep-fee-team-sub', f.team + ' \u00D7 ' + inr(f.staffRate) + ' each');
    set('ep-fee-team-s', inr(f.teamFee));
    set('ep-fee-team-d', inr(f.teamFee));
    set('ep-fee-tr-sub', f.trucks + (f.trucks === 1 ? ' vehicle' : ' vehicles') + ' \u00D7 ' + inr(f.trRate));
    set('ep-fee-tr-s', inr(f.trFee));
    set('ep-fee-tr-d', inr(f.trFee));
    set('ep-fee-sub-s', inr(f.subS));
    set('ep-fee-sub-d', inr(f.subD));
    set('ep-fee-gi-s', inr(f.giS));
    set('ep-fee-gi-d', inr(f.giD));
    set('ep-fee-gs-s', inr(f.gs));
    set('ep-fee-gs-d', inr(f.gs));
    set('ep-fee-tot-s', inr(f.totS));
    set('ep-fee-tot-d', inr(f.totD));
    feeLive.textContent = 'Estimated total for ' + group(n) + ' guests: ' + feeSentence(f) + '.';
    fee.hidden = false;
    return f;
  }

  function largeList(f) {
    var ul = largeTpl.cloneNode(true);
    ul.removeAttribute('id');
    ul.hidden = false;
    ul.querySelector('[data-team]').textContent = f.team;
    ul.querySelector('[data-trucks]').textContent = f.trucks;
    ul.querySelector('[data-veh]').textContent = f.trucks === 1 ? 'vehicle' : 'vehicles';
    return ul;
  }

  function renderFit(pkg, n, s) {
    fitList.textContent = '';
    fitTip.hidden = true;
    fee.hidden = true;
    feeLive.textContent = '';
    var p = pkgOf(pkg);
    fitKicker.textContent = (pkg === 'custom' || pkg === 'below') ? 'Your event' : 'Best fit';
    if (pkg === 'custom') {
      fit.setAttribute('data-state', 'custom');
      fitTitle.textContent = 'That is a big one. We plan events above ' + group(R.top) + ' guests one at a time.';
      fitSub.textContent = 'Send your details and we will come back with a plan and a quote.';
      return;
    }
    if (pkg === 'below') {
      fit.setAttribute('data-state', 'below');
      fitTitle.textContent = 'Our events start at ' + R.min + ' guests.';
      fitSub.textContent = 'For a smaller event, send your details below and we will confirm whether we can do it, and what it would cost.';
      return;
    }
    if (!p) {
      fit.setAttribute('data-state', 'empty');
      fitTitle.textContent = 'Add your guest count to see the package that fits.';
      fitSub.textContent = 'Starter, Standard and Premium are compared further down the page, with weddings and large events after them.';
      return;
    }
    fit.setAttribute('data-state', 'ready');
    if (pkg === 'large') {
      fitTitle.textContent = 'A wedding or large-event setup fits ' + group(n) + ' guests.';
      fitSub.textContent = 'You said about ' + group(n) + ' guests. The team is ' + R.largeTeam + ' people with no time limit on service, and the stall travels in ' + R.largeTrucks + (R.largeTrucks === 1 ? ' vehicle' : ' vehicles') + '. This is what it includes:';
      fitList.appendChild(largeList(renderFee(p, n, s)));
      return;
    }
    var src = document.querySelector('.tier[data-pkg="' + pkg + '"] ul');
    fitTitle.textContent = p.name + ' fits ' + p.span + '.';
    fitSub.textContent = 'You said about ' + group(n) + ' guests. This is what ' + p.name + ' includes:';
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
    var f = p ? feeFor(p, n, s) : null;
    var t = "Hi Scoopful! I'd like to plan an event." +
      (type ? ' Occasion: ' + type + '.' : '') +
      (n >= 1 ? ' Guests: ' + n + '.' : '') +
      (when ? ' Date: ' + when + '.' : '') +
      (c ? ' City: ' + c + '.' : '') +
      (p ? ' Package that fits: ' + p.name + '.' : '') +
      (f ? ' Estimate shown (' + each(s) + '): ' + feeSentence(f) + '.' : '') +
      (pkg === 'below' ? ' Under ' + R.min + ' guests.' : '') +
      (pkg === 'custom' ? ' Over ' + group(R.top) + ' guests.' : '');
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
    var wedHit = 0;
    if (pkg === 'large') for (var k = 0; k < WED.length; k++) if (n >= WED[k]) wedHit = WED[k];
    for (var j = 0; j < weds.length; j++) weds[j].classList.toggle('fit-hit', num(weds[j], 'data-wed') === wedHit && wedHit > 0);
    outType.value = type;
    outDate.value = when;
    outPkg.value = pkg === 'custom' ? 'Over ' + group(R.top) + ' guests, needs its own plan'
      : pkg === 'below' ? 'Under ' + R.min + ' guests, to be confirmed'
      : (p ? p.name : '');
    if (p) {
      var f = feeFor(p, n, s);
      outFee.value = p.name + ', ' + n + ' guests, ' + each(s) + ': ' + feeSentence(f) + ' (before GST: ' + inr(f.subS) + ' or ' + inr(f.subD) + ')';
    } else {
      outFee.value = '';
    }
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
