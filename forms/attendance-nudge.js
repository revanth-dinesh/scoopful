/* Scoopful attendance: the web app URL, plus pop-up reminders on Naveen's pages (/staff, /tasks, /audit, /stock, /training).
   - Quiz due (every 3 days, after punch in): "Quiz time" opens the quiz on /staff.
   - Not punched in (07:00-22:00): a full-screen pop-up "Punch in first" before he can use the page.
   - Checked in at a place for 4+ hours: "Still at <place>? Check out when you leave."
   - After the punch-out reminder time (21:00) and still on duty: "Punch out before you finish".
   "Later" hides it for 20 minutes. The attendance page itself loads this file only for the URL. */
window.SCOOPFUL_ATT_URL = 'https://script.google.com/macros/s/AKfycbzejSk7XW_BAzAsoH2Ma1H8pGw83tXoLLE5tvbHUiIyeLwgl8qKB8rKsbJ3S20JmVQTJg/exec';
(function () {
  "use strict";
  if (document.documentElement.hasAttribute("data-no-nudge")) return;
  var URL = window.SCOOPFUL_ATT_URL;
  function get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function hm(d) { return ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2); }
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
    var d = document.createElement("div"); d.className = "nudge";
    d.innerHTML = '<div class="bx"><div class="ic">' + icon + '</div><h2>' + title + '</h2><p>' + text + '</p>' +
      '<a href="' + (href || '/attendance/') + '"' + (red ? ' class="red"' : '') + '>' + btn + '</a><button type="button">Later (20 min)</button></div>';
    d.querySelector("button").onclick = function () { put("scoopful_nudge_snooze", { t: title, until: Date.now() + 20 * 60000 }); d.remove(); };
    document.body.appendChild(d);
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
  }
  function check() {
    var now = new Date(), h = now.getHours(); if (h < 7 || h >= 23) return;
    var pin = get("scoopful_att_pin");
    if (!pin) {   // has never opened the attendance page on this phone
      var k = "scoopful_nudge_ask_" + now.toDateString();
      if (!get(k)) { put(k, 1); show("⏰", "Did you punch in?", "Every work day starts with a punch in: selfie + location. It takes 20 seconds.", "Open attendance"); }
      return;
    }
    if (URL.indexOf("PASTE_") === 0) return;
    fetch(URL + "?pin=" + encodeURIComponent(pin), { redirect: "follow" }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.ok) return;
      var t = j.today || [], has = function (x) { return t.some(function (r) { return r.type === x; }); }, open = null;
      t.forEach(function (r) { if (r.type === "Check in") open = r; if (r.type === "Check out") open = null; });
      if (!has("Punch in")) return show("⏰", "Punch in first", "You have not punched in today (" + j.date + "). Punch in before you start this job.", "Punch in now", true);
      if (has("Punch out")) return;
      if (open) {
        var p = open.time.split(":"), mins = h * 60 + now.getMinutes() - (+p[0] * 60 + +p[1]);
        if (mins >= 240) return show("📍", "Still at " + open.place + "?", "You checked in there at " + open.time + ". If you have left, check out now.", "Check out");
      }
      if (hm(now) >= (j.punchOutRemind || "21:00")) return show("🌙", "Punch out", "Finishing for the day? Punch out and write what you did and what is left.", "Punch out now", true);
      if (j.quizDue && location.hash !== "#quiz") show("🧠", "Quiz time", "5 quick questions on the job and the brand. Takes 2 minutes.", "Start the quiz", false, "/staff/#quiz");
    }).catch(function () {});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", check); else check();
  document.addEventListener("visibilitychange", function () { if (!document.hidden) check(); });
})();
