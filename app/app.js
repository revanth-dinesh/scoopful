/* Scoopful app — shared helpers, animations, charts, drawer */
var ATT="https://script.google.com/macros/s/AKfycbzejSk7XW_BAzAsoH2Ma1H8pGw83tXoLLE5tvbHUiIyeLwgl8qKB8rKsbJ3S20JmVQTJg/exec";
function get(k){try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}}
function store(k,v){try{v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function clearSession(){["scoopful_pin","scoopful_role","scoopful_name","scoopful_att_pin","scoopful_id","sc_dash","scoopful_pin_admin","scoopful_pin_any","scoopful_lists","scoopful_day","scoopful_next"].forEach(function(k){try{localStorage.removeItem(k);}catch(e){}});}
function logout(){clearSession();try{if(window.ScoopfulApp&&ScoopfulApp.loggedOut)ScoopfulApp.loggedOut();}catch(e){}location.replace("/go/");}
function rupee(n){if(n==null||n==="")return "—";var neg=n<0;n=Math.abs(Math.round(n));return (neg?"-₹":"₹")+n.toLocaleString("en-IN");}
function num(n){return n==null?"—":Number(n).toLocaleString("en-IN");}
function cls(n){return n<0?"neg":n>0?"pos":"";}
function esc(s){return String(s==null?"":s).replace(/[&<>]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;"}[c];});}
var SCOOPY={stand:"/img/scoopy/stand.png",run:"/img/scoopy/run.png",sit:"/img/scoopy/sit.png",cheer:"/img/scoopy/cheer.png"};

/* reveal on scroll + count-up */
function animate(root){
  root=root||document;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);var c=e.target.querySelector?e.target.querySelector("[data-count]"):null;}});},{threshold:.12});
  root.querySelectorAll(".reveal").forEach(function(el,i){el.style.transitionDelay=(Math.min(i,6)*40)+"ms";io.observe(el);});
  setTimeout(function(){root.querySelectorAll(".reveal:not(.in)").forEach(function(el){el.classList.add("in");});},1300);
}

/* charts: animated, gradient, rounded */
function bars(data,opt){opt=opt||{};if(!data.length)return "";
  var W=330,H=120,pad=24,gap=(W-pad)/data.length,bw=gap*0.6;
  var max=Math.max.apply(null,data.map(function(d){return Math.abs(d.v);}).concat([1]));
  var g=opt.color||"var(--purple2)";
  var s='<svg viewBox="0 0 '+W+' '+(H+24)+'" width="100%" role="img">';
  data.forEach(function(d,i){var h=Math.max(2,Math.round(Math.abs(d.v)/max*H));var x=pad+i*gap+(gap-bw)/2;var y=H-h;
    s+='<rect class="bar" style="animation-delay:'+(i*55)+'ms" x="'+x+'" y="'+y+'" width="'+bw+'" height="'+h+'" rx="4" fill="'+(d.v<0?"var(--red)":g)+'"/>';
    s+='<text x="'+(x+bw/2)+'" y="'+(H+15)+'" font-size="9" fill="#766A82" text-anchor="middle" font-weight="700">'+esc(d.label)+'</text>';});
  return s+'</svg>';}
function line(data,opt){opt=opt||{};if(!data.length)return "";
  var W=330,H=110,pad=18;var max=Math.max.apply(null,data.map(function(d){return d.v;}).concat([1]));
  var step=(W-pad)/Math.max(1,data.length-1);var pts=data.map(function(d,i){return [pad/2+i*step,H-Math.round(d.v/max*H)];});
  var dd=pts.map(function(p,i){return (i?"L":"M")+p[0]+" "+p[1];}).join(" ");
  var ar="M"+pts[0][0]+" "+H+" "+pts.map(function(p){return "L"+p[0]+" "+p[1];}).join(" ")+" L"+pts[pts.length-1][0]+" "+H+" Z";
  var c=opt.color||"var(--mango)";
  var s='<svg viewBox="0 0 '+W+' '+(H+16)+'" width="100%" role="img"><defs><linearGradient id="lg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="'+c+'" stop-opacity=".28"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></linearGradient></defs>';
  s+='<path d="'+ar+'" fill="url(#lg)"/><path d="'+dd+'" fill="none" stroke="'+c+'" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>';
  pts.forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.4" fill="'+c+'"/>';});
  var last=data[data.length-1];s+='<text x="'+pts[pts.length-1][0]+'" y="'+Math.max(11,pts[pts.length-1][1]-7)+'" font-size="12" font-weight="800" fill="var(--purple)" text-anchor="end">'+esc(last.v)+'</text>';
  return s+'</svg>';}

/* bottom drawer */
function drawer(title,html){
  var ov=document.getElementById("ov")||(function(){var o=document.createElement("div");o.id="ov";o.className="ov";o.onclick=closeDrawer;document.body.appendChild(o);return o;})();
  var sh=document.getElementById("sheet")||(function(){var s=document.createElement("div");s.id="sheet";s.className="sheet";document.body.appendChild(s);return s;})();
  sh.innerHTML='<div class="grip"></div><div class="hd"><h2>'+esc(title)+'</h2><button class="x" onclick="closeDrawer()">×</button></div><div class="bd">'+html+'</div>';
  ov.classList.add("on");requestAnimationFrame(function(){sh.classList.add("on");});animate(sh);
}
function closeDrawer(){var ov=document.getElementById("ov"),sh=document.getElementById("sheet");if(sh)sh.classList.remove("on");if(ov)ov.classList.remove("on");}

function scoopyVid(name){name=name||"scoop";return '<video class="loadvid" src="/vid/scoopy-'+name+'.mp4" poster="/vid/scoopy-'+name+'.jpg" autoplay muted loop playsinline></video>';}
function loadingHTML(msg){return '<div class="load">'+scoopyVid("scoop")+'<div>'+(msg||"Loading…")+'</div></div>';}
function loadDash(cb){var pin=get("scoopful_pin");
  // show the last data instantly from cache, then refresh in the background
  var c=get("sc_dash"); if(c&&c.pin===pin&&c.data){try{cb(c.data,true);}catch(e){}}
  fetch(ATT+"?action=dash&pin="+encodeURIComponent(pin),{cache:"no-store"}).then(function(r){return r.json();}).then(function(j){if(!j.ok)throw 0;store("sc_dash",{pin:pin,data:j,t:Date.now()});cb(j,false);})
    .catch(function(){if(!(c&&c.pin===pin))document.getElementById("app").innerHTML='<div class="load">'+scoopyVid("wave")+'<div>No internet. Pull down to try again.</div></div>';});}

/* ---- order photos (staff uploads, master/family only) ---- */
function driveThumb(u){var m=String(u||"").match(/[-\w]{25,}/);return m?("https://drive.google.com/thumbnail?id="+m[0]+"&sz=w600"):u;}
function loadPhotos(cb){var pin=get("scoopful_pin");
  fetch(ATT+"?action=photos&pin="+encodeURIComponent(pin),{cache:"no-store"}).then(function(r){return r.json();})
    .then(function(j){cb(j&&j.ok?(j.photos||[]):[]);}).catch(function(){cb([]);});}
function photoGrid(photos){
  if(!photos||!photos.length)return '<div class="sub">No order photos yet today — staff add them from the app.</div>';
  var td=new Date().toLocaleDateString("en-GB",{timeZone:"Asia/Kolkata"});
  var today=photos.filter(function(p){try{return new Date(p.when).toLocaleDateString("en-GB",{timeZone:"Asia/Kolkata"})===td;}catch(e){return false;}});
  var list=today.length?today:photos.slice(0,12),h="";
  if(!today.length)h+='<div class="sub" style="margin-bottom:8px">No uploads yet today — showing the latest.</div>';
  h+='<div class="pgrid">';
  list.forEach(function(p){h+='<a class="pcell" href="'+esc(p.url)+'" target="_blank" rel="noopener">'+
    '<img loading="lazy" src="'+esc(driveThumb(p.url))+'" alt=""><div class="pmeta"><b>'+esc(p.place||"")+'</b><span>'+esc(p.time||p.date||"")+'</span></div></a>';});
  return h+'</div>';
}

/* ---- in-app updates ---- */
/* Web pages load live, so content changes appear instantly. appinfo.json lets the
   app (a) flash "Updated" when the web build bumps, and (b) show an Update banner
   when a newer APK is out (the native shell injects window.SCOOPFUL_APK). */
function toast(msg){
  var t=document.createElement("div");
  t.textContent=msg;
  t.style.cssText="position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(20px);z-index:90;"+
    "background:linear-gradient(120deg,#2F8A43,#53a35f);color:#fff;font-weight:800;padding:12px 20px;border-radius:30px;"+
    "box-shadow:0 10px 30px rgba(0,0,0,.25);opacity:0;transition:opacity .3s,transform .3s;font-family:Nunito,sans-serif;max-width:88%";
  document.body.appendChild(t);
  requestAnimationFrame(function(){t.style.opacity="1";t.style.transform="translateX(-50%) translateY(0)";});
  setTimeout(function(){t.style.opacity="0";t.style.transform="translateX(-50%) translateY(20px)";setTimeout(function(){t.remove();},350);},2600);
}
function updateBanner(url,notes){
  if(document.getElementById("sc-upd"))return;
  var b=document.createElement("div"); b.id="sc-upd";
  b.style.cssText="position:fixed;left:12px;right:12px;bottom:14px;z-index:95;background:linear-gradient(120deg,#4C2A72,#7B4BA8);"+
    "color:#fff;border-radius:18px;padding:14px 16px;box-shadow:0 12px 34px rgba(76,42,114,.4);display:flex;align-items:center;gap:12px;"+
    "font-family:Nunito,sans-serif;animation:scup .4s cubic-bezier(.22,1,.36,1)";
  b.innerHTML='<div style="font-size:26px">🚀</div><div style="flex:1"><div style="font-family:\'Baloo 2\',sans-serif;font-size:16px">Update available</div>'+
    '<div style="font-size:12.5px;opacity:.85;font-weight:700">'+(notes?esc(notes):"A newer version of the app is ready")+'</div></div>'+
    '<a href="'+url+'" style="background:#FFC266;color:#4a2f00;text-decoration:none;font-weight:800;border-radius:12px;padding:10px 16px;white-space:nowrap">Update</a>';
  document.body.appendChild(b);
  if(!document.getElementById("scup-kf")){var st=document.createElement("style");st.id="scup-kf";st.textContent="@keyframes scup{from{transform:translateY(120%)}to{transform:none}}";document.head.appendChild(st);}
}
function checkUpdates(){
  fetch("/app/appinfo.json?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.json();}).then(function(a){
    try{
      var seen=get("sc_web");
      if(typeof a.web==="number"){ if(seen!=null&&a.web>seen) toast("Updated to the latest ✓"); store("sc_web",a.web); }
      var cur=window.SCOOPFUL_APK; // injected only by the native app shell
      if(a.apk&&typeof cur==="number"&&a.apk.versionCode>cur) updateBanner(a.apk.url||"/app/",a.apk.notes);
    }catch(e){}
  }).catch(function(){});
}
if(document.readyState!=="loading")checkUpdates();else document.addEventListener("DOMContentLoaded",checkUpdates);
