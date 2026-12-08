{
const PT={
 pl:{title:"Kalkulator zboża (stolica, oazy, piekarnia)",lead:"Najbardziej opłacalna kolejność rozbudowy produkcji zboża: pola, młyn, piekarnia, rezydencja bohatera z oazami i wodociągi Egipcjan. Zawsze wybieram krok z najszybszym zwrotem.",
  fc:"Liczba pól zboża",cap:"Stolica?",mx:"Maks. poziom pól w stolicy",mxHint:"Poza stolicą pola kończą się na 10.",eg:"Egipcjanie?",egHint:"Dodaje wodociągi (+5% do bonusu oaz za poziom).",
  gold:"Bonus złota na produkcję",gold25:"Tak (+25%)",yes:"Tak",no:"Nie",none:"Brak",
  oases:"Oazy zbożowe (najwyższa pierwsza)",oHint:"1. oaza przy rezydencji bohatera 10, 2. przy 15, 3. przy 20.",
  finalL:"zboża / h na końcu planu",steps:"kroków",tcost:"surowców łącznie",firstB:"pierwszy budynek w kroku",
  table:"Plan rozbudowy",copy:"Kopiuj tabelę",copied:"Skopiowano!",copyFail:"Nie udało się skopiować",
  cB:"[M,P,R,W]",cF:"Pola (poziom × ile)",cP:"Produkcja /h",cA:"Akcja",cC:"Koszt",cR:"Dni do zwrotu",
  field:l=>`Rozbuduj pole zboża do poziomu ${l}.`,mill:l=>`Rozbuduj młyn do poziomu ${l}.`,bakery:l=>`Rozbuduj piekarnię do poziomu ${l}.`,
  hm:l=>`Rozbuduj rezydencję bohatera do poziomu ${l} i zajmij oazę.`,ww:l=>`Rozbuduj wodociągi do poziomu ${l}.`,done:"Gotowe!",
  howTitle:"Jak to liczę?",
  how:`<p>Produkcja = suma produkcji pól × złoto (1,25) × (1 + młyn + piekarnia + oazy). Młyn i piekarnia dają po 5% za poziom (maks. 25%), oazy 25% lub 50%. U Egipcjan wodociągi zwiększają bonus oaz o 5% za poziom.</p>
<p>W każdym kroku sprawdzam wszystkie możliwe ruchy i wybieram ten, który najszybciej się zwróci: <b>dni do zwrotu = koszt (drewno+glina+żelazo+zboże) ÷ przyrost produkcji ÷ 24</b>. Jeśli budynek wymaga czegoś wcześniej (np. piekarnia: młyn 5 i pole 10), liczę koszt i zysk całego łańcucha razem.</p>
<p>Kolumna [M,P,R,W] = poziomy: młyn, piekarnia, rezydencja bohatera, wodociągi. Koszt to koszt pojedynczego kroku. Nie uwzględniam utrzymania (populacji) ani budynku głównego.</p>`},
 en:{spd:"Server speed",spdHint:"Production is multiplied by the server speed.",title:"Crop calculator (capital, oases, bakery)",lead:"The most profitable order to grow crop production: fields, grain mill, bakery, hero's mansion with oases and Egyptian waterworks. Each step picks the fastest return on investment.",
  fc:"Crop field count",cap:"Capital?",mx:"Max field level in capital",mxHint:"Outside the capital fields stop at 10.",eg:"Egyptians?",egHint:"Adds waterworks (+5% to oasis bonus per level).",
  gold:"Gold production bonus",gold25:"Yes (+25%)",yes:"Yes",no:"No",none:"None",
  oases:"Crop oases (highest first)",oHint:"1st oasis at hero's mansion 10, 2nd at 15, 3rd at 20.",
  finalL:"crop / h at the end of the plan",finalS:s=>`crop / h at the end of the plan (x${s} server)`,steps:"steps",tcost:"resources in total",firstB:"first building at step",
  table:"Build order",copy:"Copy table",copied:"Copied!",copyFail:"Copy failed",
  cB:"[M,B,H,W]",cF:"Fields (level × count)",cP:"Production /h",cA:"Action",cC:"Cost",cR:"Days for ROI",
  field:l=>`Upgrade a crop field to level ${l}.`,mill:l=>`Upgrade the grain mill to level ${l}.`,bakery:l=>`Upgrade the bakery to level ${l}.`,
  hm:l=>`Upgrade the hero's mansion to level ${l} and capture your oasis.`,ww:l=>`Upgrade the waterworks to level ${l}.`,done:"Done!",
  howTitle:"How is it calculated?",
  how:`<p>Production = sum of field production × server speed × gold (1.25) × (1 + mill + bakery + oases). The build order is the same on every speed; production is multiplied by the speed and days for ROI are divided by it. Mill and bakery give 5% per level (max 25%), oases 25% or 50%. For Egyptians the waterworks add 5% to the oasis bonus per level.</p>
<p>At each step every possible move is checked and the fastest payback wins: <b>days for ROI = cost (wood+clay+iron+crop) ÷ production gain ÷ 24</b>. When a building needs something first (e.g. bakery: mill 5 and a level 10 field), the cost and gain of the whole chain are counted together.</p>
<p>The [M,B,H,W] column = levels of grain mill, bakery, hero's mansion, waterworks. Cost is the cost of that single step. Upkeep (population) and the main building are not included.</p>`}
};
const $=id=>document.getElementById(id);
const t=k=>HT.t(k),L=()=>HT.lang;
let steps=[];
const groupF=f=>{const m=new Map();f.forEach(l=>m.set(l,(m.get(l)||0)+1));return [...m].map(([l,c])=>`${l}×${c}`).join(" · ")};
const actTxt=a=>a[0]==="done"?t("done"):t(a[0])(a[1]);
function calc(){
 const o={fields:+$("fc").value,capital:$("cap").value==="1",egypt:$("eg").value==="1",oases:[+$("o1").value,+$("o2").value,+$("o3").value],gold:$("gold").value==="1",maxCap:+$("mx").value};
 $("mx").disabled=!o.capital;
 const sp=+$("spd").value||1;
 steps=cropPlan(o).map(s=>({...s,p:s.p*sp,roi:s.roi==null?null:s.roi/sp}));
 document.querySelector("[data-t=finalL]").textContent=t("finalS")(sp);
 const nf=n=>Math.round(n).toLocaleString(L());
 $("final").textContent=nf(steps[steps.length-1].p);
 $("nSteps").textContent=steps.length-1;
 $("tCost").textContent=nf(steps.reduce((a,s)=>a+s.cost,0));
 const fb=steps.findIndex(s=>s.act[0]!=="field"&&s.act[0]!=="done");
 $("firstB").textContent=fb<0?"–":"#"+(fb+1);
 $("tb").innerHTML=steps.map((s,i)=>{
  const bld=s.act[0]!=="field"&&s.act[0]!=="done";
  return `<tr${bld?' class="bld"':''}><td class="n">${i+1}</td><td>[${s.m},${s.b},${s.h},${s.w}]</td><td class="wrap">${groupF(s.f)}</td><td class="n">${nf(s.p)}</td><td class="wrap">${actTxt(s.act)}</td><td class="n">${s.cost?nf(s.cost):""}</td><td class="n">${s.roi==null?"":s.roi.toFixed(2)}</td></tr>`;
 }).join("");
}
["spd","fc","cap","eg","gold","o1","o2","o3","mx"].forEach(id=>$(id).addEventListener("change",calc));
$("copy").onclick=async()=>{
 const b=$("copy");const head=["#",t("cB"),t("cF"),t("cP"),t("cA"),t("cC"),t("cR")].join("\t");
 const body=steps.map((s,i)=>[i+1,`[${s.m},${s.b},${s.h},${s.w}]`,`[${s.f.join(",")}]`,Math.round(s.p),actTxt(s.act),s.cost||"",s.roi==null?"":s.roi.toFixed(2)].join("\t")).join("\n");
 try{await navigator.clipboard.writeText(head+"\n"+body);b.textContent=t("copied")}catch(e){b.textContent=t("copyFail")}
 setTimeout(()=>b.textContent=t("copy"),1600);
};
const st=document.createElement("style");st.textContent="tr.bld td{background:color-mix(in srgb,var(--or) 18%,transparent);font-weight:700}";document.head.appendChild(st);
HT.init(PT,calc);
}
