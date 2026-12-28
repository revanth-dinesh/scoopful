/* Scoopful Master — shared sub-page shell (loads after app.js) */
function guardMaster(){var r=get("scoopful_role");if(r!=="master"&&r!=="family"){location.replace("/go/");return false;}return true;}

/* period segmented control. Returns HTML; wire with onPeriod(). */
var PERIODS=[["day","Daily"],["week","Weekly"],["month","Monthly"],["qtr","Quarterly"],["year","Yearly"],["ytd","YTD"],["all","All-time"]];
function periodBar(active){
  return '<div class="seg" id="pseg">'+PERIODS.map(function(p){
    return '<button data-p="'+p[0]+'"'+(p[0]===active?' class="on"':'')+'>'+p[1]+'</button>';}).join("")+'</div>';
}
function onPeriod(cb){var seg=document.getElementById("pseg");if(!seg)return;
  seg.querySelectorAll("button").forEach(function(b){b.onclick=function(){
    seg.querySelectorAll("button").forEach(function(x){x.classList.remove("on");});
    b.classList.add("on");cb(b.getAttribute("data-p"));};});}

/* premium hero stat block */
function statHero(theme,k,v,d,chips){
  var c=(chips||[]).map(function(x){return '<div class="chip"><div class="cv">'+x[1]+'</div><div class="ck">'+esc(x[0])+'</div></div>';}).join("");
  return '<div class="stat '+theme+' reveal"><div class="k">'+esc(k)+'</div><div class="v">'+v+'</div>'+
    (d?'<div class="d">'+esc(d)+'</div>':'')+(c?'<div class="chips">'+c+'</div>':'')+'</div>';
}

/* a detail row with value + optional % + optional meter */
function drow(name,val,pct,meterPct){
  return '<div class="row"><span>'+esc(name)+'</span>'+
    (pct!=null?'<span class="pct">'+pct+'</span>':'')+
    '<b>'+val+'</b></div>'+
    (meterPct!=null?'<div class="meter"><i style="width:'+Math.max(2,Math.min(100,meterPct))+'%"></i></div>':'');
}

/* locked / needs-data panel */
function lock(title,items,need){
  return '<div class="lock reveal"><div class="lh"><span class="b">NEXT</span>'+esc(title)+'</div>'+
    '<ul>'+items.map(function(i){return '<li>'+esc(i)+'</li>';}).join("")+'</ul>'+
    (need?'<div class="need">🔌 To switch this on: '+esc(need)+'</div>':'')+'</div>';
}

/* sub-page header injected into .sub-top (title set per page in HTML) */
function updatedLine(d){return '<div class="updated reveal"><span class="dot"></span>'+esc(d.date)+' · updated '+esc(d.time)+' · sales refresh 4× a day</div>';}

/* period availability helper: which periods we can show from current feed */
function periodNote(p){
  if(p==="day")return "Daily split needs the per-day sales feed (coming with the 4×/day item export).";
  if(p==="week")return "Weekly split needs the per-day sales feed.";
  if(p==="qtr")return "Quarterly split needs per-month history to be filled for the whole quarter.";
  return "";
}
