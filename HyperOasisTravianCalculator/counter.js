{
const PT={
 pl:{title:"Kalkulator kontrataku",lead:"Policz, o której wysłać przechwytujące wojsko, żeby uderzyło w wioskę atakującego zaraz po powrocie jego wojsk do domu.",
  hVillage:"Atakowana wioska",coords:"Koordynaty",arr:"Czas dojścia ataku (data i godzina)",srv:"Prędkość wojsk na serwerze",srvHint:"Mnożnik prędkości jednostek (1 = normalny serwer).",
  off:"Uderz X sekund po powrocie",offHint:"Zapas, żeby wojsko atakującego na pewno było już w domu.",
  hAtt:"Atakujący",usp:"Prędkość najwolniejszej jednostki (pola/h)",uspHint:"Prędkość bazowa, np. pałkarz 7, Imperianin 6.",ts:"Plac turniejowy (poziom)",art:"Artefakt prędkości",boots:"Buty bohatera (>20 pól)",map:"Mapa bohatera (powrót)",
  none:"Brak",attHint:"Buty i mapa działają tylko, gdy bohater idzie z wojskiem. Mapa przyspiesza powrót.",
  backL:"wojsko atakującego wraca do domu",distL:"odległość",retL:"czas powrotu",
  hInt:"Przechwytujący",addI:"+ Dodaj przechwytującego",rm:"Usuń",icoords:"Wysyłasz z wioski",icHint:"Puste = z atakowanej wioski.",
  sendAt:"Wyślij o",inL:"Za",travel:"Czas marszu",hit:"Uderzy o",late:"za późno",iname:"Przechwytujący",fields:"pól",
  howTitle:"Jak to liczę?",
  how:`<p><b>Powrót atakującego</b> = czas dojścia ataku + czas marszu z powrotem do jego wioski (odległość ÷ prędkość, z uwzględnieniem placu turniejowego, butów, artefaktu, mapy i prędkości serwera).</p>
<p><b>Wysyłka przechwytującego</b> = powrót atakującego + zapas sekund − czas marszu przechwytującego do wioski atakującego.</p>
<p>Plac turniejowy i buty przyspieszają tylko odcinek powyżej 20 pól. Odległość liczę z zawijaniem mapy 401×401. Czasy wpisuj w czasie serwera, a odliczanie „Za” liczy się według zegara twojego komputera.</p>`},
 en:{title:"Counter attack calculator",lead:"Find out when to send your interceptor so it hits the attacker's village right after his troops return home.",
  hVillage:"Village under attack",coords:"Coordinates",arr:"Arrival time of the attack (date and time)",srv:"Server troop speed",srvHint:"Unit speed multiplier (1 = normal server).",
  off:"Hit X seconds after return",offHint:"Margin so the attacker's troops are surely home.",
  hAtt:"Attacker",usp:"Slowest unit speed (fields/h)",uspHint:"Base speed, e.g. Clubswinger 7, Imperian 6.",ts:"Tournament Square (level)",art:"Speed artefact",boots:"Hero boots (>20 fields)",map:"Hero map (return)",
  none:"None",attHint:"Boots and map only work when the hero travels with the troops. The map speeds up the way back.",
  backL:"attacker's troops are back home",distL:"distance",retL:"return time",
  hInt:"Interceptors",addI:"+ Add interceptor",rm:"Remove",icoords:"Sending from village",icHint:"Empty = from the attacked village.",
  sendAt:"Send at",inL:"In",travel:"Travel time",hit:"Hits at",late:"too late",iname:"Interceptor",fields:"fields",
  howTitle:"How is it calculated?",
  how:`<p><b>Attacker back</b> = arrival time + travel time back to his village (distance ÷ speed, with Tournament Square, boots, artefact, map and server speed).</p>
<p><b>Interceptor departure</b> = attacker back + margin seconds − interceptor travel time to the attacker's village.</p>
<p>Tournament Square and boots only speed up the part beyond 20 fields. Distance uses the 401×401 wrapping map. Enter times in server time; the “In” countdown uses your computer clock.</p>`}
};
const $=id=>document.getElementById(id);
const t=k=>HT.t(k);
const W=401;
const dist=(x1,y1,x2,y2)=>{let dx=Math.abs(x1-x2),dy=Math.abs(y1-y2);dx=Math.min(dx,W-dx);dy=Math.min(dy,W-dy);return Math.sqrt(dx*dx+dy*dy)};
function travelMs(d,p){ // p:{sp,ts,art,boots,map}
 const srv=+$("srv").value||1;const v=p.sp*srv*p.art*(1+(p.map||0));if(!(v>0))return NaN;
 const h=Math.min(d,20)/v+Math.max(0,d-20)/(v*(1+0.2*p.ts+p.boots));
 return Math.round(h*3600)*1000;
}
const p2=n=>String(n).padStart(2,"0");
const fDate=ms=>{const d=new Date(ms);return `${p2(d.getDate())}.${p2(d.getMonth()+1)}.${d.getFullYear()} ${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())}`};
const fDur=ms=>{const neg=ms<0;let s=Math.round(Math.abs(ms)/1000);const h=Math.floor(s/3600);s%=3600;return (neg?"−":"")+`${p2(h)}:${p2(Math.floor(s/60))}:${p2(s%60)}`};
const num=(el,d=0)=>{const v=parseFloat(el.value);return isNaN(v)?d:v};
let back=NaN,sends=[];
function calc(){
 const [Y,M,D]=($("arrD").value||"").split("-").map(Number);const [h,mi,s]=($("arrT").value||"0:0:0").split(":").map(Number);
 const arr=new Date(Y,(M||1)-1,D||1,h||0,mi||0,s||0).getTime();
 const dx=num($("dx")),dy=num($("dy")),ax=num($("ax")),ay=num($("ay"));
 const d=dist(dx,dy,ax,ay);
 const ret=travelMs(d,{sp:num($("asp")),ts:num($("ats")),art:+$("aart").value,boots:+$("aboots").value,map:+$("amap").value});
 back=arr+ret;
 const ok=!isNaN(back)&&$("arrD").value;
 $("back").textContent=ok?fDate(back):"–";
 $("dist").textContent=d.toFixed(2)+" "+t("fields");
 $("ret").textContent=isNaN(ret)?"–":fDur(ret);
 sends=[];
 document.querySelectorAll(".icard").forEach((c,i)=>{
  c.querySelector(".iname").textContent=t("iname")+" "+(i+1);
  const ixv=c.querySelector(".ix").value,iyv=c.querySelector(".iy").value;
  const ix=ixv===""?dx:+ixv,iy=iyv===""?dy:+iyv;
  const di=dist(ix,iy,ax,ay);
  const tr=travelMs(di,{sp:num(c.querySelector(".isp")),ts:num(c.querySelector(".its")),art:+c.querySelector(".iart").value,boots:+c.querySelector(".iboots").value,map:0});
  const hit=back+num($("off"))*1000,send=hit-tr;
  c.querySelector(".isend").textContent=ok&&!isNaN(send)?fDate(send):"–";
  c.querySelector(".itr").textContent=isNaN(tr)?"–":fDur(tr)+` (${di.toFixed(1)})`;
  c.querySelector(".ihit").textContent=ok?fDate(hit):"–";
  sends.push({c,send:ok?send:NaN});
 });
 tick();
}
function tick(){
 const now=Date.now();
 for(const s of sends){const el=s.c.querySelector(".iin");if(isNaN(s.send)){el.textContent="–";continue}
  const diff=s.send-now;el.textContent=diff<0?t("late")+" ("+fDur(diff)+")":fDur(diff);el.classList.toggle("late",diff<0)}
}
function addI(){
 const n=$("itpl").content.firstElementChild.cloneNode(true);
 n.querySelector(".rm").onclick=()=>{n.remove();calc()};
 n.addEventListener("input",calc);n.addEventListener("change",calc);
 $("ints").appendChild(n);HT.init(PT,calc);
}
// domyślny czas: teraz + 1 h
const d0=new Date(Date.now()+3600e3);
$("arrD").value=`${d0.getFullYear()}-${p2(d0.getMonth()+1)}-${p2(d0.getDate())}`;
$("arrT").value=`${p2(d0.getHours())}:${p2(d0.getMinutes())}:${p2(d0.getSeconds())}`;
document.querySelectorAll("main input,main select").forEach(el=>{el.addEventListener("input",calc);el.addEventListener("change",calc)});
$("addI").onclick=addI;
addI();
setInterval(tick,1000);
}
