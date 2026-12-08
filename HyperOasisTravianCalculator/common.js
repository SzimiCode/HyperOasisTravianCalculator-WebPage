/* Wspólny skrypt dla wszystkich podstron: język PL/EN, menu, wykrywanie blokowania reklam. */
const HT=(()=>{
 const C={
  pl:{nav1:"Farmlista",nav2:"Zboże",nav3:"Kontratak",nav5:"Raid tracker",nav6:"Artefakty",nav4:"Farm Bot",ad:"Miejsce na reklamę",
   abnote:"HyperOasisTravianCalculator jest darmowy dzięki reklamom. Rozważ wyłączenie blokowania reklam na tej stronie.",
   promoT:"Travian Farming Bot",promoP:"Licencja za $70. Napisz:",promoGo:"Więcej o bocie →",
   foot:"HyperOasisTravianCalculator — nieoficjalne narzędzia dla graczy, niezwiązane z Travian Games GmbH.",privacy:"Polityka prywatności"},
  en:{nav1:"Farm list",nav2:"Crop",nav3:"Counter",nav5:"Raid tracker",nav6:"Artefacts",nav4:"Farm Bot",ad:"Ad space",
   abnote:"HyperOasisTravianCalculator is free thanks to its advertising. Please consider allowing ads on this site.",
   promoT:"Travian Farming Bot",promoP:"$70 per license. Email:",promoGo:"More about the bot →",
   foot:"HyperOasisTravianCalculator — unofficial fan tools, not affiliated with Travian Games GmbH.",privacy:"Privacy policy"}
 };
 const lang="en"; // strona tylko po angielsku (polskie teksty zostają w kodzie na przyszłość)
 let dict={pl:{},en:{}},cb=()=>{};
 const t=k=>{const d=dict[lang]||{};return k in d?d[k]:(k in C[lang]?C[lang][k]:k)};
 function apply(){
  document.documentElement.lang=lang;
  document.querySelectorAll("[data-t]").forEach(el=>{const v=t(el.dataset.t);if(typeof v==="string")el.textContent=v});
  document.querySelectorAll("[data-th]").forEach(el=>{const v=t(el.dataset.th);if(typeof v==="string")el.innerHTML=v});
  document.querySelectorAll("[data-tp]").forEach(el=>{el.placeholder=t(el.dataset.tp)});
  document.querySelectorAll(".lang button").forEach(b=>b.classList.toggle("on",b.dataset.l===lang));
  document.querySelectorAll(".stack td[data-l]").forEach(c=>delete c.dataset.l);
  cb();
 }
  // etykiety kolumn tabel na telefonie
 new MutationObserver(()=>{for(const c of document.querySelectorAll(".stack td:not([data-l])")){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest("table").rows[0].cells[i]?.textContent||""}}).observe(document.body,{childList:true,subtree:true});
 // wykrywanie AdBlocka: element-przynęta, który blokery ukrywają
 const bait=document.createElement("div");bait.className="adsbox ad-banner ad-placement pub_300x250 textads adsbait";bait.innerHTML="&nbsp;";document.body.appendChild(bait);
 setTimeout(()=>{const cs=getComputedStyle(bait);if(!bait.offsetParent&&cs.position!=="fixed"||bait.offsetHeight===0||cs.display==="none"||cs.visibility==="hidden"){document.querySelectorAll(".abnote").forEach(n=>n.classList.add("show"))}},400);
 return {t,init:(d,f)=>{dict=d||dict;cb=f||cb;apply()},get lang(){return lang}};
})();
