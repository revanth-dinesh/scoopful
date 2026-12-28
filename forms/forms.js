/* Scoopful forms: shared helpers. Loaded by /daily, /stock, /training, /staff, /attendance, /outlets and /issues.
   SF.get / SF.post talk to the forms script. SF.att talks to the attendance script (Today list, punches, offs, issues, outlets). */
var SF = (function () {
  "use strict";
  var URL = 'https://script.google.com/macros/s/AKfycbzu17YoCUnYGgXjFDQ_nN9-Oakc24vh8jt4zvhg5Bc7jAJd9bS2Jg2U1eNWw2phAPBpeA/exec';
  var FALLBACK_ITEMS = [
    ["Vanilla","Grams","Ice cream"],["Cookies N Cream","Grams","Ice cream"],["Jackfruit","Grams","Ice cream"],["Custard Apple (Sitaphal)","Grams","Ice cream"],
    ["Belgian Chocolate","Grams","Ice cream"],["Mango Alphonso","Grams","Ice cream"],["Chocolate Roasted Almond","Grams","Ice cream"],["Pistachio","Grams","Ice cream"],
    ["Rasmalai","Grams","Ice cream"],["Butterscotch","Grams","Ice cream"],["Red Velvet Cake","Grams","Ice cream"],["Kundha","Grams","Ice cream"],
    ["Serving Cups — Small","Pcs","Consumable"],["Serving Cups — Medium/Large","Pcs","Consumable"],["Serving Cups Big","Pcs","Consumable"],["Spoons","Pcs","Consumable"],
    ["Lid Small","Pcs","Consumable"],["Lid Medium/Large","Pcs","Consumable"],["Waffle Roll","Pcs","Consumable"],
    ["Pistachio Paste","Grams","Topping/Sauce"],["Caramel Sauce","Grams","Topping/Sauce"],["Chocolate Sauce","Grams","Topping/Sauce"],["Raspberry Sauce","Grams","Topping/Sauce"],
    ["Mango Pulp","Grams","Topping/Sauce"],["Almonds","Grams","Topping/Sauce"],["Pistachio Nuts","Grams","Topping/Sauce"],["Cashew","Grams","Topping/Sauce"],
    ["Oreo","Grams","Topping/Sauce"],["Rainbow Sprinkles","Grams","Topping/Sauce"]
  ].map(function (r) { return { name: r[0], unit: r[1], category: r[2] }; });
  var FALLBACK = { outlets: ["Sahakarnagar", "Sarjapur", "Basavanagudi"], staff: [], auditors: ["Naveen"], items: FALLBACK_ITEMS, passMark: 0.8, role: "admin" };
  var S = { pin: "", lists: FALLBACK, role: "" };

  function $(id) { return document.getElementById(id); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function nowHM() { var d = new Date(); return pad(d.getHours()) + ":" + pad(d.getMinutes()); }
  function today() { var d = new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(n) { return Math.round(n || 0).toLocaleString("en-IN"); }
  function num(v) { var x = parseFloat(v); return isNaN(x) ? null : x; }
  function prettyDate(ymd) { var p = String(ymd).split("-"), m = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]; return p.length === 3 ? p[2] + "-" + m[+p[1] - 1] + "-" + p[0] : ymd; }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function uniq(a) { return a.filter(function (x, i) { return x && a.indexOf(x) === i; }); }

  function chips(box, list, val, onPick) {
    box.innerHTML = "";
    list.forEach(function (o) {
      var label = typeof o === "object" ? o.label : o, v = typeof o === "object" ? o.v : o;
      var b = document.createElement("button"); b.type = "button"; b.className = "chip" + (val === v ? " sel" : ""); b.innerHTML = label;
      b.onclick = function () { onPick(v); }; box.appendChild(b);
    });
  }
  function options(sel, list, val, placeholder) {
    sel.innerHTML = (placeholder ? '<option value="">' + esc(placeholder) + '</option>' : "") +
      list.map(function (o) { return '<option' + (o === val ? " selected" : "") + '>' + esc(o) + '</option>'; }).join("");
  }
  function show(id) {
    document.querySelectorAll(".screen").forEach(function (s) { s.classList.remove("on"); });
    $(id).classList.add("on"); window.scrollTo(0, 0);
  }
  function busy(btn, text) { btn.dataset.label = btn.dataset.label || btn.textContent; btn.disabled = true; btn.innerHTML = '<span class="spinner"></span>' + (text || "Saving"); }
  function idle(btn) { btn.disabled = false; btn.textContent = btn.dataset.label || "Save"; }
  function jump(el) { if (el) { el.scrollIntoView({ behavior: "smooth", block: "center" }); return false; } return true; }

  function photo(cb) {
    var inp = document.createElement("input"); inp.type = "file"; inp.accept = "image/*"; inp.setAttribute("capture", "environment");
    inp.onchange = function () {
      var f = inp.files && inp.files[0]; if (!f) return;
      var url = window.URL.createObjectURL(f), img = new Image();
      img.onload = function () {
        var max = 1280, w = img.naturalWidth, h = img.naturalHeight, r = Math.min(1, max / Math.max(w, h));
        var c = document.createElement("canvas"); c.width = Math.round(w * r); c.height = Math.round(h * r);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        window.URL.revokeObjectURL(url); cb(c.toDataURL("image/jpeg", 0.7));
      };
      img.onerror = function () { alert("This photo could not be read. Please try again."); };
      img.src = url;
    };
    inp.click();
  }
  function photoField(btn, img, data) {
    if (data) { img.src = data; img.classList.add("on"); btn.classList.add("done"); btn.textContent = "✓ Photo added. Tap to take again"; }
    else { img.removeAttribute("src"); img.classList.remove("on"); btn.classList.remove("done"); btn.textContent = "📷 Take photo"; }
  }

  function get(action, params) {
    var q = "?action=" + action + "&pin=" + encodeURIComponent(S.pin);
    Object.keys(params || {}).forEach(function (k) { q += "&" + k + "=" + encodeURIComponent(params[k]); });
    return fetch(URL + q, { redirect: "follow" }).then(function (r) { return r.json(); }).then(check);
  }
  function post(payload) {
    payload.pin = S.pin;
    payload.id = payload.id || ("f" + Date.now() + Math.random().toString(36).slice(2, 7));
    return fetch(URL, { method: "POST", body: JSON.stringify(payload), redirect: "follow" })
      .then(function (r) { return r.json(); }).then(check);
  }
  function check(j) { if (!j.ok) { var e = new Error(j.error || "ERR"); e.data = j; throw e; } return j; }
  function errText(err) {
    var m = String(err && err.message);
    if (m === "BAD_QTY") return "Not saved. The amount for " + (err.data && err.data.item || "one item") + " is too big. Tubs and grams are separate boxes. Check it and save again.";
    if (m === "WRONG_PIN") return "Wrong PIN. Close the page and open it again.";
    if (/fetch|network|load|timed out|JSON/i.test(m)) return "Not saved. Check the internet and tap again. What you typed is still here.";
    return "Not saved. The sheet gave an error: " + m + ". Do NOT tap again. Send a screenshot of this to Revanth.";
  }

  /* ---------- attendance script ---------- */
  var ATT = { pin: "" };
  function attUrl() { return window.SCOOPFUL_ATT_URL; }
  function device() { var d = store("scoopful_att_device"); if (!d) { d = "P" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); store("scoopful_att_device", d); } return d; }
  ATT.get = function (action) { return fetch(attUrl() + "?pin=" + encodeURIComponent(ATT.pin) + "&action=" + action, { redirect: "follow" }).then(function (r) { return r.json(); }).then(check); };
  ATT.post = function (b) {
    b.pin = ATT.pin; b.device = device(); b.phoneTime = Date.now(); b.rid = b.rid || (Date.now().toString(36) + Math.random().toString(36).slice(2, 6));
    return fetch(attUrl(), { method: "POST", body: JSON.stringify(b), redirect: "follow" }).then(function (r) { return r.json(); }).then(check);
  };
  /* Opens a page with Naveen's PIN and remembers it on this phone. load(first) must return a promise. */
  ATT.login = function (load) {
    var saved = store("scoopful_att_pin");
    function pw(v) { var e = document.querySelector("#s-pin .pin-wrap"); if (e) e.style.display = v ? "" : "none"; }
    function go(pin, silent) {
      var btn = $("pinBtn"); busy(btn, "Opening"); ATT.pin = pin;
      load().then(function () { store("scoopful_att_pin", pin); })
        .catch(function (e) {
          var wrong = String(e.message) === "WRONG_PIN"; if (wrong) store("scoopful_att_pin", null);
          pw(true); $("pinErr").textContent = wrong ? (silent ? "" : "Wrong PIN. Try again.") : "No internet right now. Try again."; show("s-pin");
        }).then(function () { idle(btn); });
    }
    $("pinBtn").onclick = function () { var p = $("pin").value.trim(); if (!p) { $("pinErr").textContent = "Type the PIN."; return; } go(p); };
    $("pin").addEventListener("keydown", function (e) { if (e.key === "Enter") $("pinBtn").click(); });
    if (saved) { pw(false); go(saved, true); }
  };
  /* Best location within about 10 seconds, or null when there is none. */
  function place() {
    return new Promise(function (done) {
      if (!navigator.geolocation) { done(null); return; }
      var best = null, w = null, over = false;
      function end() { if (over) return; over = true; if (w !== null) navigator.geolocation.clearWatch(w); done(best); }
      w = navigator.geolocation.watchPosition(function (p) {
        var c = p.coords; if (!best || c.accuracy < best.acc) best = { lat: +c.latitude.toFixed(6), lng: +c.longitude.toFixed(6), acc: Math.round(c.accuracy) };
        if (best.acc <= 40) end();
      }, function () { end(); }, { enableHighAccuracy: true, maximumAge: 60000, timeout: 10000 });
      setTimeout(end, 10500);
    });
  }
  function hm(m) { m = Math.max(0, Math.round(m || 0)); var h = Math.floor(m / 60); return (h ? h + " h" : "") + (h && m % 60 ? " " : "") + (m % 60 || !h ? (m % 60) + " min" : ""); }

  /* PIN screen. needRole: 'admin' or 'any'. Remembers the PIN on this phone. */
  function login(needRole, onReady) {
    var saved = store("scoopful_pin_" + needRole) || store("scoopful_att_pin") || store("scoopful_pin");
    var cached = store("scoopful_lists");
    function clean(l) {
      l.staff = (l.staff || []).filter(function (p) { return p.name && p.name !== "Sample Staff"; }); l.auditors = uniq(l.auditors || []); if (!l.auditors.length) l.auditors = ["Naveen"];
      l.items = (l.items || []).filter(function (i) { return i.name && i.unit && i.category && i.name.length < 60; }); if (!l.items.length) l.items = FALLBACK_ITEMS; return l;
    }
    function go(pin, silent) {
      var btn = $("pinBtn"); busy(btn, "Opening");
      S.pin = pin;
      get("lists").then(function (l) {
        if (!l.role) throw new Error("OLD_SCRIPT");
        if (needRole === "admin" && l.role !== "admin") throw new Error("WRONG_PIN");
        clean(l);
        S.lists = l; S.role = l.role; store("scoopful_pin_" + needRole, pin); store("scoopful_lists", l);
        onReady(l);
      }).catch(function (err) {
        if (String(err.message) === "OLD_SCRIPT") { $("pinErr").textContent = "PIN is correct. But the Google Sheet script is the old version. Revanth: paste the new Code.gs in Apps Script and deploy a New version."; show("s-pin"); }
        else if (String(err.message) === "WRONG_PIN") { store("scoopful_pin_" + needRole, null); $("pinErr").textContent = silent ? "" : "Wrong PIN. Try again."; show("s-pin"); }
        else {
          var c = store("scoopful_lists"); if (c) { S.lists = c; S.role = c.role; }
          $("pinErr").textContent = "No internet right now. You can fill the form. Send it when the internet is back.";
          setTimeout(function () { onReady(S.lists); }, 1000);
        }
      }).then(function () { idle(btn); });
    }
    function bg(pin) {
      S.pin = pin;
      get("lists").then(function (l) {
        if (!l.role || (needRole === "admin" && l.role !== "admin")) return;
        clean(l); S.lists = l; S.role = l.role; store("scoopful_pin_" + needRole, pin); store("scoopful_lists", l);
      }).catch(function (e) {
        if (String(e.message) === "WRONG_PIN") { store("scoopful_pin_" + needRole, null); store("scoopful_lists", null); S.pin = ""; $("pinErr").textContent = ""; show("s-pin"); }
      });
    }
    $("pinBtn").onclick = function () { var p = $("pin").value.trim(); if (!p) { $("pinErr").textContent = "Type the PIN."; return; } go(p); };
    $("pin").addEventListener("keydown", function (e) { if (e.key === "Enter") $("pinBtn").click(); });
    if (saved && cached && cached.role && !(needRole === "admin" && cached.role !== "admin")) { S.pin = saved; S.lists = cached; S.role = cached.role; onReady(cached); bg(saved); }
    else if (saved) { go(saved, true); }
  }
  function logout(needRole) { store("scoopful_pin_" + needRole, null); location.reload(); }

  return { S: S, $: $, pad: pad, nowHM: nowHM, today: today, esc: esc, fmt: fmt, num: num, prettyDate: prettyDate, store: store, uniq: uniq,
           chips: chips, options: options, show: show, busy: busy, idle: idle, jump: jump, photo: photo, photoField: photoField,
           get: get, post: post, errText: errText, att: ATT, place: place, hm: hm, login: login, logout: logout, FALLBACK_ITEMS: FALLBACK_ITEMS };
})();
