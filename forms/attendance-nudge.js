/* Scoopful attendance: the web app URL, the "Today" link in the header, and pop-up reminders on Naveen's pages.
   - Not punched in (07:00 to 23:00): "Punch in first".
   - Checked in at a place for 4 hours or more: "Still there?"
   - 9 hours done and still on duty: "Punch out when you finish".
   No pop-ups on his weekly off or leave. "Later" hides one for 20 minutes.
   Pages with <html data-no-nudge> only get the URL and the Today link (the Today page shows all of this itself). */
window.SCOOPFUL_ATT_URL = 'https://script.google.com/macros/s/AKfycbzejSk7XW_BAzAsoH2Ma1H8pGw83tXoLLE5tvbHUiIyeLwgl8qKB8rKsbJ3S20JmVQTJg/exec';
(function () {
  "use strict";
  var brand = document.querySelector(".top .brand");
  if (brand && !/^\/staff/.test(location.pathname)) {   // every page goes back to the Today list
    brand.innerHTML = brand.innerHTML.replace(/^\s*Scoop<span>ful<\/span>\s*/, "");   // room for the link on a phone
    var a = document.createElement("a"); a.href = "/staff/"; a.textContent = "‹ Today"; a.setAttribute("aria-label", "Back to the Today list");
    a.style.cssText = "color:#fff;text-decoration:none;font:800 15px Nunito,system-ui,sans-serif;background:rgba(255,255,255,.16);border-radius:10px;padding:9px 12px;margin-right:10px;vertical-align:3px;white-space:nowrap";
    brand.insertBefore(a, brand.firstChild); brand.style.whiteSpace = "nowrap";
  }
  if (document.documentElement.hasAttribute("data-no-nudge")) return;
  var URL = window.SCOOPFUL_ATT_URL;
  function get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var css = ".nudge{position:fixed;inset:0;z-index:999;background:rgba(42,31,51,.72);display:flex;align-items:center;justify-content:center;padding:18px;font-family:Nunito,system-ui,sans-serif}" +
    ".nudge .bx{background:#fff;border-radius:22px;max-width:420px;width:100%;padding:24px 20px;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,.3)}" +
    ".nudge .ic{font-size:46px;line-height:1}.nudge h2{font-family:'Baloo 2',Nunito,sans-serif;color:#4C2A72;font-size:26px;margin:8px 0 6px}" +
    ".nudge p{color:#2A1F33;font-weight:600;margin:0 0 16px}.nudge a,.nudge button{display:block;width:100%;font:inherit;font-weight:800;font-size:18px;min-height:54px;border-radius:14px;border:0;margin-top:8px;cursor:pointer;text-decoration:none;line-height:54px}" +
    ".nudge a{background:#4C2A72;color:#fff}.nudge a.red{background:#D64545}.nudge button{background:#F1EAF9;color:#4C2A72}";
  function show(icon, title, text, btn, red, href) {
    var snooze = get("scoopful_nudge_snooze");
    if (snooze && snooze.t === title && Date.now() < snooze.until) return;
    if (document.querySelector(".nudge")) return;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var d = document.createElement("div"); d.className = "nudge"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", title);
    d.innerHTML = '<div class="bx"><div class="ic">' + icon + '</div><h2>' + title + '</h2><p>' + text + '</p>' +
      '<a href="' + (href || '/attendance/') + '"' + (red ? ' class="red"' : '') + '>' + btn + '</a><button type="button">Later (20 min)</button></div>';
    d.querySelector("button").onclick = function () { put("scoopful_nudge_snooze", { t: title, until: Date.now() + 20 * 60000 }); d.remove(); };
    document.body.appendChild(d);
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
  }
  function check() {
    var now = new Date(), h = now.getHours(); if (h < 7 || h >= 23) return;
    var pin = get("scoopful_att_pin"); if (!pin) return;   // outlet staff, or a phone that never opened Naveen's pages
    fetch(URL + "?action=nudge&pin=" + encodeURIComponent(pin), { redirect: "follow" }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.ok) return;
      var t = j.today || [], has = function (x) { return t.some(function (r) { return r.type === x; }); }, open = null;
      t.forEach(function (r) { if (r.type === "Check in") open = r; if (r.type === "Check out") open = null; });
      if (!has("Punch in")) { if (!j.off) show("⏰", "Punch in first", "You have not punched in today (" + j.date + "). Punch in before you start this job.", "Punch in now", true, "/attendance/#in"); return; }
      if (has("Punch out")) return;
      if (j.mins >= (j.need || 540)) return show("🌙", "9 hours done", "You have done your 9 hours today. Punch out when you finish.", "Punch out", false, "/attendance/#out");
      if (open) {
        var p = open.time.split(":"), mins = h * 60 + now.getMinutes() - (+p[0] * 60 + +p[1]);
        if (mins >= 240) show("📍", "Still at " + open.place + "?", "You checked in there at " + open.time + ". Starting a job at the next outlet checks you out by itself.", "Open Today", false, "/staff/");
      }
    }).catch(function () {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", check); else check();
  document.addEventListener("visibilitychange", function () { if (!document.hidden) check(); });
})();
