{
const PT={
 pl:{title:"Kalkulator farmlisty",lead:"Wklej farmlistę z gry, a policzę, ile jednostek trzeba na każdą oazę, żeby lista chodziła 24/7.",
  speed:"Prędkość najwolniejszej jednostki (pola/h)",speedHint:"Np. 14 — z uwzględnieniem prędkości serwera i bonusów.",
  interval:"Co ile wysyłasz farmlistę",intervalHint:"Np. 6 min 0 s albo 2 min 45 s.",
  per:"Jednostek w jednym ataku",perHint:"Ile wojska wysyłasz na jeden cel.",
  ts:"Plac turniejowy (poziom)",tsHint:"Opcjonalnie. Działa tylko powyżej 20 pól (+20%/poziom).",
  paste:"Wklej farmlistę skopiowaną z gry (albo wpisz ręcznie: nazwa (x|y) populacja odległość)",clear:"Wyczyść",sample:"Wstaw przykład",
  ph:"Wklej tutaj całą farmlistę (Ctrl+A / Ctrl+C w grze)…",
  total:"jednostek łącznie, żeby lista chodziła 24/7",targets:"celów",sends:"wysyłek / h",avg:"średnio tam i z powrotem",max:"najdłużej tam i z powrotem",
  table:"Wyniki dla każdego celu",copy:"Kopiuj tabelę",copied:"Skopiowano!",copyFail:"Nie udało się skopiować",
  cTarget:"Oaza / cel",cDist:"Pola",cOne:"W jedną stronę",cRt:"Tam i z powrotem",cWaves:"Ataków w drodze",cUnits:"Jednostki",
  empty:"Wklej farmlistę powyżej — wyniki pojawią się tutaj.",
  found:(n,s)=>`Znaleziono celów: ${n}.`+(s?` Pominięto ${s} (brak odległości — pewnie ucięte przy kopiowaniu).`:""),
  none:"Nie znaleziono żadnych celów. Skopiuj całą farmlistę razem z koordynatami, np. (−125|−23).",
  badInput:"Podaj prędkość większą od 0 i odstęp wysyłki dłuższy niż 0 s.",
  sampleNote:"Przykładowe dane — wklej własną farmlistę.",howTitle:"Jak to liczę?",
  how:`<p><b>Czas tam i z powrotem</b> = 2 × odległość ÷ prędkość najwolniejszej jednostki. Przy placu turniejowym odcinek powyżej 20 pól jest szybszy o 20% za każdy poziom.</p>
<p><b>Ataków w drodze</b> = czas tam i z powrotem ÷ odstęp wysyłki, zaokrąglone w górę. Tyle grup wojska jest jednocześnie w trasie do danego celu, zanim pierwsza wróci na kolejną wysyłkę.</p>
<p><b>Jednostki</b> = ataki w drodze × jednostek w jednym ataku. Suma ze wszystkich celów to wojsko potrzebne, żeby lista chodziła non stop.</p>
<p>Przykład: odległość 7 pól, prędkość 14 pól/h → tam i z powrotem 1 h. Wysyłka co 6 min → 10 ataków w drodze.</p>`},
 en:{title:"Farm list calculator",lead:"Paste your farm list from the game and get the troops needed per oasis to keep it running 24/7.",
  speed:"Slowest unit speed (fields/h)",speedHint:"E.g. 14 — including server speed and bonuses.",
  interval:"Send the farm list every",intervalHint:"E.g. 6 min 0 s or 2 min 45 s.",
  per:"Troops per raid",perHint:"How many troops you send to one target.",
  ts:"Tournament Square (level)",tsHint:"Optional. Only applies beyond 20 fields (+20%/level).",
  paste:"Paste the farm list copied from the game (or type: name (x|y) population distance)",clear:"Clear",sample:"Insert example",
  ph:"Paste the whole farm list here…",
  total:"troops in total to keep the list running 24/7",targets:"targets",sends:"sends / h",avg:"average round trip",max:"longest round trip",
  table:"Results per target",copy:"Copy table",copied:"Copied!",copyFail:"Copy failed",
  cTarget:"Oasis / target",cDist:"Fields",cOne:"One way",cRt:"Round trip",cWaves:"Raids on the way",cUnits:"Troops",
  empty:"Paste a farm list above — results will appear here.",
  found:(n,s)=>`Targets found: ${n}.`+(s?` Skipped ${s} (no distance — probably cut off when copying).`:""),
  none:"No targets found. Copy the whole farm list including coordinates, e.g. (−125|−23).",
  badInput:"Enter a speed above 0 and a send interval longer than 0 s.",
  sampleNote:"Example data — paste your own farm list.",howTitle:"How is it calculated?",
  how:`<p><b>Round trip</b> = 2 × distance ÷ slowest unit speed. With a Tournament Square the part beyond 20 fields is 20% faster per level.</p>
<p><b>Raids on the way</b> = round trip ÷ send interval, rounded up. That is how many troop groups travel to one target at the same time before the first one is back for the next send.</p>
<p><b>Troops</b> = raids on the way × troops per raid. The sum over all targets is the army needed to keep the list running non-stop.</p>
<p>Example: distance 7 fields, speed 14 fields/h → round trip 1 h. Sending every 6 min → 10 raids on the way.</p>`}
};
const SAMPLE=`[00] Clay&Iron
18/19 being raided
Unoccupied oasis (−125|−23)\t0\t3.6\t1\t1\t14:45:51\t16\t1,492
Unoccupied oasis (−131|−20)\t0\t4\t1\t1\t14:48:13\t16\t1,492
Unoccupied oasis (−131|−18)\t0\t4.5\t1\t1\t14:51:03\t18\t1,492
Unoccupied oasis (−132|−19)\t0\t5.1\t1\t1\t14:44:42\t17\t1,477
Unoccupied oasis (−122|−23)\t0\t5.8\t1\t1\t14:49:05\t12\t1,047
Unoccupied oasis (−127|−27)\t0\t7\t1\t1\t14:46:03\t14\t1,492
Unoccupied oasis (−122|−15)\t0\t7.1\t1\t1\t14:46:29\t2\t342
Unoccupied oasis (−125|−13)\t0\t7.3\t1\t1\t14:47:44\t6\t442
Unoccupied oasis (−119|−23)\t0\t8.5\t1\t1\t14:45:16\t10\t1,031
Unoccupied oasis (−131|−11)\t0\t9.8\t1\t1\t14:43:01\t16\t1,474
Unoccupied oasis (−130|−10)\t0\t10.4\t1\t1\t14:46:34\t12\t1,044
Unoccupied oasis (−117|−14)\t0\t11.7\t1\t1\t14:43:46\t18\t1,476`;
const $=id=>document.getElementById(id);
const t=k=>HT.t(k),L=()=>HT.lang;
let rows=[],sortK="i",sortDir=1,isSample=false;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function num(tok){
 if(tok==null)return NaN;tok=tok.trim();
 if(/^\d{1,3}([,.\s]\d{3})+$/.test(tok)&&!/^\d+[.,]\d$/.test(tok))return +tok.replace(/[,.\s]/g,"");
 if(/^\d+([.,]\d+)?$/.test(tok))return +tok.replace(",",".");
 return NaN;
}
function parse(raw){
 let s=raw.replace(/[​-‏‪-‮⁦-⁩﻿]/g,"").replace(/[−–]/g,"-");
 const bm=s.match(/https?:\/\/[^\s/)\]]+/);const base=bm?bm[0]:null;
 s=s.replace(/\[([^\]]*)\]\([^)\s]*\)/g,"$1").replace(/https?:\/\/\S+/g," ");
 const ms=[...s.matchAll(/\(\s*(-?\d+)\s*\|\s*(-?\d+)\s*\)/g)];
 const out=[];let skipped=0;
 ms.forEach((m,k)=>{
  const end=k+1<ms.length?ms[k+1].index:s.length;
  const seg=s.slice(m.index+m[0].length,end);
  const ls=s.lastIndexOf("\n",m.index)+1;
  const name=s.slice(ls,m.index).replace(/\s+/g," ").trim();
  const tk=seg.split(/\s+/).filter(Boolean);
  let d=NaN;
  if(!isNaN(num(tk[0]))&&!isNaN(num(tk[1])))d=num(tk[1]);
  else if(!isNaN(num(tk[0]))&&/[.,]\d$/.test(tk[0]))d=num(tk[0]);
  if(isNaN(d)){skipped++;return}
  out.push({name:name||"?",x:+m[1],y:+m[2],d,base});
 });
 return {out,skipped};
}
const fmt=h=>{const s=Math.round(h*3600);return `${Math.floor(s/3600)}:${String(Math.floor(s%3600/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`};
const coordTxt=(x,y)=>`(${String(x).replace("-","−")}|${String(y).replace("-","−")})`;
function calc(){
 const v=parseFloat($("speed").value);
 const iv=(parseInt($("imin").value)||0)*60+(parseInt($("isec").value)||0);
 const per=Math.max(1,parseInt($("per").value)||1);
 const ts=Math.min(20,Math.max(0,parseInt($("ts").value)||0));
 const msg=$("msg");const {out,skipped}=parse($("list").value);
 if(!(v>0)||!(iv>0)){msg.textContent=t("badInput");msg.className="msg err";rows=[];return render()}
 const f=1+0.2*ts;
 rows=out.map((r,i)=>{const one=Math.min(r.d,20)/v+Math.max(0,r.d-20)/(v*f);const rt=2*one;const waves=Math.max(1,Math.ceil(rt*3600/iv-1e-9));return {...r,i:i+1,one,rt,waves,units:waves*per}});
 if(!$("list").value.trim()){msg.textContent="";msg.className="msg"}
 else if(!rows.length){msg.textContent=t("none");msg.className="msg err"}
 else{msg.textContent=t("found")(rows.length,skipped)+(isSample?" "+t("sampleNote"):"");msg.className="msg"}
 $("big").textContent=rows.reduce((a,r)=>a+r.units,0).toLocaleString(L());
 $("sTargets").textContent=rows.length;
 $("sSends").textContent=(3600/iv).toLocaleString(L(),{maximumFractionDigits:1});
 $("sAvg").textContent=rows.length?fmt(rows.reduce((a,r)=>a+r.rt,0)/rows.length):"–";
 $("sMax").textContent=rows.length?fmt(Math.max(...rows.map(r=>r.rt))):"–";
 render();
}
function render(){
 document.querySelectorAll("#tbl th").forEach(th=>{th.removeAttribute("aria-sort");if(th.dataset.k===sortK)th.setAttribute("aria-sort",sortDir>0?"ascending":"descending")});
 if(!rows.length){$("tb").innerHTML=`<tr><td class="empty" colspan="7">${esc(t("empty"))}</td></tr>`;return}
 const s=[...rows].sort((a,b)=>{const A=a[sortK],B=b[sortK];return (typeof A==="string"?A.localeCompare(B):A-B)*sortDir});
 $("tb").innerHTML=s.map(r=>{
  const nm=r.base?`<a href="${esc(r.base)}/map?x=${r.x}&amp;y=${r.y}" target="_blank" rel="noopener">${esc(r.name)}</a>`:esc(r.name);
  return `<tr><td class="n">${r.i}</td><td class="wrap">${nm}<span class="coord">${esc(coordTxt(r.x,r.y))}</span></td><td class="n">${r.d.toLocaleString(L())}</td><td class="n">${fmt(r.one)}</td><td class="n">${fmt(r.rt)}</td><td class="n">${r.waves}</td><td class="n units">${r.units.toLocaleString(L())}</td></tr>`;
 }).join("");
}
["speed","imin","isec","per","ts"].forEach(id=>$(id).addEventListener("input",calc));
$("list").addEventListener("input",()=>{isSample=false;calc()});
$("clear").onclick=()=>{$("list").value="";isSample=false;calc();$("list").focus()};
$("sample").onclick=()=>{$("list").value=SAMPLE;isSample=true;calc()};
document.querySelectorAll("#tbl th").forEach(th=>th.onclick=()=>{const k=th.dataset.k;if(sortK===k)sortDir*=-1;else{sortK=k;sortDir=1}render()});
$("copy").onclick=async()=>{
 const b=$("copy");
 const head=[t("cTarget"),t("cDist"),t("cOne"),t("cRt"),t("cWaves"),t("cUnits")].join("\t");
 const body=rows.map(r=>[r.name+" "+coordTxt(r.x,r.y),r.d,fmt(r.one),fmt(r.rt),r.waves,r.units].join("\t")).join("\n");
 try{await navigator.clipboard.writeText(head+"\n"+body);b.textContent=t("copied")}catch(e){b.textContent=t("copyFail")}
 setTimeout(()=>b.textContent=t("copy"),1600);
};
$("list").value=SAMPLE;isSample=true;
HT.init(PT,calc);
}
