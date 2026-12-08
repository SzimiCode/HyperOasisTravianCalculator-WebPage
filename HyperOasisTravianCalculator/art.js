{
const PT={en:{
 title:"Artefact map",lead:"How artefacts are usually spread around the map centre — rings and spirals, shown on an example layout.",
 hMap:"Example artefact layout",scale:"Unique artefact radius on your server",scaleHint:"Usually 18–30 fields. The whole map is scaled to it.",
show:"Show",tierU:"Unique",tierG:"Great (large)",tierS:"Small",
 lines:"Spiral lines",labels:"Labels",
 rnd:"The pattern of spots is what matters — which artefact lands on which spot is random. For example, a unique artefact can appear on any of the unique spots near the centre. Colours show one example server.",
 hFacts:"What we know about artefact spawns",
 facts:`<ul>
<li>The pattern of spawn spots (rings and spirals) and their positions relative to each other stay the same — only the size of the pattern changes.</li>
<li>Which artefact appears on which spot is random. A unique artefact can spawn on any of the unique spots, a great one on any great spot, and so on.</li>
<li>The more players and the more spread out they are, the wider the “spirals” become.</li>
<li>Spawns follow the <b>density</b> of villages, not just their number. A big cluster of villages in one area changes the density; a quadrant with few players squeezes the spiral on that side.</li>
<li>If everyone settles near the centre, the spiral is tight; if alliances spread out, it gets looser.</li>
<li>The ring of unique artefacts usually lies between <b>18 and 30 fields</b> from (0|0).</li>
<li>Alliances often settle several catapult villages in their own and the opposite quadrants before release to cover as much of the map as possible.</li>
</ul>`,
 src:"Example positions are approximate, read from a public chart of a ts30 x3 server (2023) published by lepetithedouin.fr. Your server will differ.",
 tip:(n,x,y)=>`Example: ${n} · (${x}|${y})`}};
const $=id=>document.getElementById(id);
const t=k=>HT.t(k);
// type: color, effect
const TYPES={
 Architect:{c:"#9a6a2f",e:"Stronger buildings"},Boots:{c:"#3f8f46",e:"Faster troops"},Diet:{c:"#d99a1e",e:"Lower crop upkeep"},
 Fools:{c:"#3fa9d6",e:"Random effect"},Trainers:{c:"#d2453a",e:"Faster training"},Storage:{c:"#E59A59",e:"Great warehouse/granary"},
 Confusion:{c:"#8a3fa0",e:"Bigger cranny, random catapults"},Eyes:{c:"#2b55c9",e:"Better scouting"}};
// [tier, type, numeral, x, y] — approximate positions at unique radius ≈ 21
const D=[
 ["U","Fools","",3,20],["U","Eyes","",-15,16],["U","Architect","",19,11],["U","Confusion","",-22,-3],["U","Trainers","",-12,-19],["U","Diet","",7,-21],["U","Boots","",20,-8],
 ["G","Architect","I",32,12],["G","Architect","II",13,-31],["G","Architect","III",-32,-13],["G","Architect","IV",-13,33],
 ["G","Boots","I",43,-5],["G","Boots","II",-4,-40],["G","Boots","III",-42,5],["G","Boots","IV",-4,43],
 ["G","Diet","I",46,-27],["G","Diet","II",-27,-45],["G","Diet","III",-45,26],["G","Diet","IV",27,45],
 ["G","Trainers","I",34,-51],["G","Trainers","II",-51,-34],["G","Trainers","III",-33,51],["G","Trainers","IV",51,33],
 ["G","Storage","I",12,-69],["G","Storage","II",-70,-8],["G","Storage","III",-8,68],["G","Storage","IV",69,8],
 ["G","Confusion","I",-25,-75],["G","Confusion","II",-73,25],["G","Confusion","III",25,74],["G","Confusion","IV",73,-25],
 ["G","Eyes","I",-61,-60],["G","Eyes","II",-61,61],["G","Eyes","III",61,61],["G","Eyes","IV",60,-61],
 ["S","Eyes","V",-36,29],["S","Eyes","VI",7,45],["S","Eyes","VII",45,17],["S","Eyes","VIII",36,-28],["S","Eyes","IX",-7,-46],["S","Eyes","X",-44,-18],
 ["S","Confusion","V",-30,49],["S","Confusion","VI",29,51],["S","Confusion","VII",58,1],["S","Confusion","VIII",30,-50],["S","Confusion","IX",-29,-51],["S","Confusion","X",-58,0],
 ["S","Storage","V",-13,70],["S","Storage","VI",53,45],["S","Storage","VII",66,-23],["S","Storage","VIII",8,-71],["S","Storage","IX",-53,-46],["S","Storage","X",-66,22],
 ["S","Trainers","V",13,80],["S","Trainers","VI",76,29],["S","Trainers","VII",65,-52],["S","Trainers","VIII",-13,-81],["S","Trainers","IX",-76,-30],["S","Trainers","X",-64,52],
 ["S","Fools","I",75,43],["S","Fools","II",86,-9],["S","Fools","III",63,-58],["S","Fools","IV",18,-85],["S","Fools","V",-36,-79],["S","Fools","VI",-75,-43],["S","Fools","VII",-87,9],["S","Fools","VIII",-64,58],["S","Fools","IX",-18,85],["S","Fools","X",35,78],
 ["S","Diet","V",45,82],["S","Diet","VI",94,2],["S","Diet","VII",49,-81],["S","Diet","VIII",-45,-82],["S","Diet","IX",-94,-3],["S","Diet","X",-48,80],
 ["S","Boots","V",79,69],["S","Boots","VI",100,-34],["S","Boots","VII",20,-103],["S","Boots","VIII",-79,-69],["S","Boots","IX",-100,33],["S","Boots","X",-20,103],
 ["S","Architect","V",109,42],["S","Architect","VI",91,-74],["S","Architect","VII",-18,-116],["S","Architect","VIII",-108,-42],["S","Architect","IX",-91,74],["S","Architect","X",18,116]
];
const TIERN={U:"Unique",G:"Great",S:"Small"};
const nameOf=a=>`${TIERN[a[0]]} ${a[1]}${a[2]?" "+a[2]:""}`;
const CHAIN=["Architect","Boots","Diet","Trainers","Storage","Confusion","Eyes"];
const W=401,dist=(x1,y1,x2,y2)=>{let dx=Math.abs(x1-x2),dy=Math.abs(y1-y2);dx=Math.min(dx,W-dx);dy=Math.min(dy,W-dy);return Math.sqrt(dx*dx+dy*dy)};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function pts(){const k=(+$("rad").value||21)/21;return D.map(a=>({a,x:Math.round(a[3]*k),y:Math.round(a[4]*k)}))}
function draw(){
 const k=(+$("rad").value||21)/21;$("radv").textContent=$("rad").value;
 const P=pts(),show={U:$("fU").checked,G:$("fG").checked,S:$("fS").checked};
 const R=Math.max(130,Math.ceil(125*k/20)*20);
 let g="";
 for(let v=-R;v<=R;v+=20){g+=`<line x1="${v}" y1="${-R}" x2="${v}" y2="${R}" class="gl${v===0?" ax":""}"/><line x1="${-R}" y1="${v}" x2="${R}" y2="${v}" class="gl${v===0?" ax":""}"/>`;
  if(v&&v%40===0)g+=`<text x="${v}" y="5" class="tk">${v}</text><text x="3" y="${-v+1.5}" class="tk" text-anchor="start">${v}</text>`}
 // rings: mean radius per tier+type
 const groups={};P.forEach(p=>{const key=p.a[0]+p.a[1];(groups[key]=groups[key]||[]).push(p)});
 for(const key in groups){const ps=groups[key];if(!show[ps[0].a[0]])continue;const r=ps.reduce((s,p)=>s+Math.hypot(p.x,p.y),0)/ps.length;
  if(ps[0].a[0]==="U")continue;g+=`<circle r="${r.toFixed(1)}" fill="none" stroke="${TYPES[ps[0].a[1]].c}" stroke-opacity=".28" stroke-width="1.6"/>`}
 if(show.U){const u=P.filter(p=>p.a[0]==="U");const ur=u.reduce((s,p)=>s+Math.hypot(p.x,p.y),0)/u.length;g+=`<circle r="${(ur+5).toFixed(1)}" class="core"/>`}
 // spiral lines (small artefacts, per numeral: Architect → … → Eyes)
 if($("fL").checked&&show.S){for(const n of ["V","VI","VII","VIII","IX","X"]){const seq=CHAIN.map(ty=>P.find(p=>p.a[0]==="S"&&p.a[1]===ty&&p.a[2]===n)).filter(Boolean);
  g+=`<polyline points="${seq.map(p=>`${p.x},${-p.y}`).join(" ")}" fill="none" stroke="#3b1e16" stroke-width=".6" stroke-opacity=".55"/>`}}
 P.forEach((p,i)=>{if(!show[p.a[0]])return;const c=TYPES[p.a[1]].c,r=p.a[0]==="U"?3.4:p.a[0]==="G"?2.8:2.1;
  g+=`<g class="pt" data-i="${i}"><circle cx="${p.x}" cy="${-p.y}" r="${r}" fill="${c}" stroke="#fff" stroke-width=".8"/>`+
   ($("fT").checked?`<text x="${p.x+r+1}" y="${-p.y+1.4}" class="lb" fill="${c}">${p.a[0]}${p.a[0]==="U"?"":" "}${p.a[1]} ${p.a[2]}</text>`:"")+`</g>`});
 const svg=$("map");svg.setAttribute("viewBox",`${-R} ${-R} ${2*R} ${2*R}`);svg.innerHTML=g;
 svg.querySelectorAll(".pt").forEach(el=>{el.addEventListener("pointerenter",e=>{const p=P[+el.dataset.i];const tip=$("tip");tip.textContent=t("tip")(nameOf(p.a),p.x,p.y)+" — the artefact on this spot is random on each server";tip.style.display="block"});
  el.addEventListener("pointermove",e=>{const b=$("mapwrap").getBoundingClientRect();const tip=$("tip");tip.style.left=Math.min(e.clientX-b.left+12,b.width-tip.offsetWidth-4)+"px";tip.style.top=(e.clientY-b.top+12)+"px"});
  el.addEventListener("pointerleave",()=>$("tip").style.display="none")});
 $("legend").innerHTML=Object.entries(TYPES).map(([k,v])=>`<span><i style="background:${v.c}"></i>${k}</span>`).join("");
}
["rad","fU","fG","fS","fL","fT"].forEach(id=>$(id).addEventListener("input",draw));
HT.init(PT,draw);
}
