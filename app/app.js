/* Scoopful app — shared helpers, animations, charts, drawer */
var ATT="https://script.google.com/macros/s/AKfycbzejSk7XW_BAzAsoH2Ma1H8pGw83tXoLLE5tvbHUiIyeLwgl8qKB8rKsbJ3S20JmVQTJg/exec";
function get(k){try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}}
function store(k,v){try{v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function clearSession(){["scoopful_pin","scoopful_role","scoopful_name","scoopful_att_pin","scoopful_id"].forEach(function(k){try{localStorage.removeItem(k);}catch(e){}});}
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

function loadingHTML(msg){return '<div class="load"><img src="'+SCOOPY.run+'" alt=""><div>'+(msg||"Loading…")+'</div></div>';}
function loadDash(cb){var pin=get("scoopful_pin");
  fetch(ATT+"?action=dash&pin="+encodeURIComponent(pin)).then(function(r){return r.json();}).then(function(j){if(!j.ok)throw 0;cb(j);})
    .catch(function(){document.getElementById("app").innerHTML='<div class="load"><img src="'+SCOOPY.sit+'" alt=""><div>No internet. Pull down to try again.</div></div>';});}
