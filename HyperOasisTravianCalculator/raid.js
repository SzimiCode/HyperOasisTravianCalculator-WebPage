{
const PT={en:{
 title:"Raid tracker",lead:"Paste the “Robbers of the week” top 10 from the statistics a few times, and see how much each player raided between your snapshots.",
 paste:"Paste the top 10 robbers (or the whole Top 10 page)",ph:"1.  PlayerName  1,234,567\n2.  OtherPlayer  987,654\n…",
 when:"Time of this snapshot",now:"Now",add:"Add snapshot",reset:"Reset all",
 hHist:"Snapshots",noHist:"No snapshots yet. Paste the top 10 and click “Add snapshot”.",del:"Delete",
 from:"From",to:"To",hRes:"Raided between snapshots",copy:"Copy table",copied:"Copied!",copyFail:"Copy failed",
 cRank:"#",cPlayer:"Player",cFrom:"Start",cTo:"End",cGain:"Raided",cHour:"Per hour",cDay:"Per day",
 total:"resources raided by the top 10",period:"time between",top:"best raider",players:"players",
 needTwo:"Add at least two snapshots to compare.",
 parsed:n=>`Found ${n} players.`,noParse:"No players found. Copy the table rows: rank, name and number.",
 added:n=>`Snapshot saved (${n} players).`,confirm:"Click again to delete all snapshots.",
 resetNote:"↻ weekly reset — counted from 0",newNote:"not in the starting top 10",
 howTitle:"How does it work?",
 how:`<p>Open <b>Statistics → Top 10</b> in the game, copy the <b>Robbers of the week</b> table (or the whole page) and paste it here. Set the time and click <b>Add snapshot</b>. Do it again later.</p>
<p><b>Raided</b> = end value − start value. <b>Per hour</b> and <b>per day</b> divide it by the time between the two snapshots.</p>
<p>The weekly ranking resets on Monday. If a value went down, the tracker assumes a reset and counts the end value only (a lower bound). Players who were not in the starting top 10 are shown without a difference.</p>
<p>Snapshots are stored only in your browser on this device.</p>`}};
const $=id=>document.getElementById(id);
const t=k=>HT.t(k);
const KEY="ht-raid-v1";
let snaps=[];try{snaps=JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){snaps=[]}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(snaps))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const nf=n=>Math.round(n).toLocaleString("en");
const p2=n=>String(n).padStart(2,"0");
const fDate=ms=>{const d=new Date(ms);return `${p2(d.getDate())}.${p2(d.getMonth()+1)}.${d.getFullYear()} ${p2(d.getHours())}:${p2(d.getMinutes())}`};
const fDur=ms=>{const m=Math.round(ms/60000);const d=Math.floor(m/1440),h=Math.floor(m%1440/60),mi=m%60;return (d?d+"d ":"")+h+"h "+p2(mi)+"m"};
const numv=s=>{const c=s.replace(/[\s.,'’]/g,"");return /^\d+$/.test(c)?+c:NaN};
function parse(raw){
 let lines=raw.replace(/[​-‏‪-‮⁦-⁩﻿]/g,"").split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
 const hi=lines.findIndex(l=>/robber|raider/i.test(l));
 if(hi>=0){lines=lines.slice(hi+1);const stop=lines.findIndex(l=>/attackers|defenders|climbers/i.test(l)&&!/\d{3}/.test(l));if(stop>=0)lines=lines.slice(0,stop)}
 const out=[];
 for(const l of lines){const m=l.match(/^(\d{1,2})\.?\s+(.+?)\s+([\d][\d\s.,'’]*)$/);if(m){const v=numv(m[3]);if(!isNaN(v))out.push({r:+m[1],name:m[2].trim(),v})}}
 if(!out.length){ // rank, name and value on separate lines
  for(let i=0;i+2<lines.length;i++){if(/^\d{1,2}\.?$/.test(lines[i])&&!isNaN(numv(lines[i+2]))){out.push({r:parseInt(lines[i]),name:lines[i+1],v:numv(lines[i+2])});i+=2}}
 }
 const seen=new Set();return out.filter(e=>!seen.has(e.name)&&seen.add(e.name));
}
function setNow(){const d=new Date();$("d").value=`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`;$("tm").value=`${p2(d.getHours())}:${p2(d.getMinutes())}`}
function whenMs(){const [Y,M,D]=$("d").value.split("-").map(Number);const [h,mi]=($("tm").value||"0:0").split(":").map(Number);return new Date(Y,M-1,D,h||0,mi||0).getTime()}
function preview(){const n=parse($("list").value).length;const m=$("msg");if(!$("list").value.trim()){m.textContent="";m.className="msg"}else{m.textContent=n?t("parsed")(n):t("noParse");m.className=n?"msg":"msg err"}}
function render(){
 snaps.sort((a,b)=>a.at-b.at);
 $("hist").innerHTML=snaps.length?snaps.map((s,i)=>`<li><b>${fDate(s.at)}</b><span>${s.rows.length} ${t("players")}</span><button class="btn ghost" type="button" data-i="${i}">${esc(t("del"))}</button></li>`).join(""):`<li class="muted">${esc(t("noHist"))}</li>`;
 $("hist").querySelectorAll("button").forEach(b=>b.onclick=()=>{snaps.splice(+b.dataset.i,1);save();render()});
 const opts=snaps.map((s,i)=>`<option value="${i}">${fDate(s.at)}</option>`).join("");
 const f=$("from"),to=$("to");const fv=f.value,tv=to.value;
 f.innerHTML=opts;to.innerHTML=opts;
 f.value=fv!==""&&+fv<snaps.length?fv:"0";to.value=tv!==""&&+tv<snaps.length&&+tv>+f.value?tv:String(snaps.length-1);
 compare();
}
let rows=[];
function compare(){
 const tb=$("tb");
 if(snaps.length<2){rows=[];tb.innerHTML=`<tr><td class="empty" colspan="7">${esc(t("needTwo"))}</td></tr>`;["sTotal","sPeriod","sTop"].forEach(id=>$(id).textContent="–");return}
 let a=snaps[+$("from").value],b=snaps[+$("to").value];if(a.at>b.at)[a,b]=[b,a];
 const hrs=(b.at-a.at)/3600e3;const A=new Map(a.rows.map(r=>[r.name,r.v]));
 rows=b.rows.map(r=>{const s=A.get(r.name);let g=null,note="";
  if(s==null)note=t("newNote");else if(r.v<s){g=r.v;note=t("resetNote")}else g=r.v-s;
  return {r:r.r,name:r.name,s,e:r.v,g,note}}).sort((x,y)=>(y.g??-1)-(x.g??-1));
 tb.innerHTML=rows.map((r,i)=>`<tr><td class="n">${i+1}</td><td class="wrap"><b>${esc(r.name)}</b>${r.note?`<span class="coord">${esc(r.note)}</span>`:""}</td><td class="n">${r.s==null?"–":nf(r.s)}</td><td class="n">${nf(r.e)}</td><td class="n units">${r.g==null?"–":nf(r.g)}</td><td class="n">${r.g==null||hrs<=0?"–":nf(r.g/hrs)}</td><td class="n">${r.g==null||hrs<=0?"–":nf(r.g/hrs*24)}</td></tr>`).join("");
 const tot=rows.reduce((x,r)=>x+(r.g||0),0);
 $("sTotal").textContent=nf(tot);$("sPeriod").textContent=fDur(b.at-a.at);$("sTop").textContent=rows[0]&&rows[0].g!=null?rows[0].name:"–";
}
$("add").onclick=()=>{
 const r=parse($("list").value);const m=$("msg");
 if(!r.length){m.textContent=t("noParse");m.className="msg err";return}
 snaps.push({at:whenMs(),rows:r});save();$("list").value="";m.textContent=t("added")(r.length);m.className="msg";
 $("to").value="";render();
};
let armed=false;
$("reset").onclick=()=>{if(!armed){armed=true;$("msg").textContent=t("confirm");$("msg").className="msg err";setTimeout(()=>armed=false,3000);return}snaps=[];save();armed=false;$("msg").textContent="";render()};
$("nowB").onclick=setNow;
$("list").addEventListener("input",preview);
$("from").onchange=compare;$("to").onchange=compare;
$("copy").onclick=async()=>{const b=$("copy");const head=["#",t("cPlayer"),t("cFrom"),t("cTo"),t("cGain")].join("\t");
 const body=rows.map((r,i)=>[i+1,r.name,r.s??"",r.e,r.g??""].join("\t")).join("\n");
 try{await navigator.clipboard.writeText(head+"\n"+body);b.textContent=t("copied")}catch(e){b.textContent=t("copyFail")}setTimeout(()=>b.textContent=t("copy"),1600)};
setNow();
HT.init(PT,render);
}
