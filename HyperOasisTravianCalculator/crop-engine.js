/* HyperTravian crop calculator engine */
const CROP_PROD=[3,7,13,21,31,46,70,98,140,203,280,392,525,691,889,1120,1400,1820,2240,2800,3430,4270];
const COST={ // base cost [wood,clay,iron,crop], level multiplier
 crop:{b:[70,90,70,20],k:1.67},
 mill:{b:[500,440,380,1240],k:1.8},
 bakery:{b:[1200,1480,870,1600],k:1.8},
 hm:{b:[700,670,700,240],k:1.33},
 ww:{b:[910,945,910,340],k:1.31}
};
function cost(type,lvl){const c=COST[type];const f=Math.pow(c.k,lvl-1);return c.b.reduce((a,v)=>a+Math.round(v*f/5)*5,0)}
function cropPlan(o){
 // o: {fields, capital, egypt, oases:[pct...], gold, maxCap}
 const maxF=o.capital?o.maxCap:10;
 const oases=o.oases.filter(x=>x>0).sort((a,b)=>b-a);
 const gold=o.gold?1.25:1;
 const S={f:Array(o.fields).fill(0),m:0,b:0,h:0,w:0};
 const clone=s=>({f:s.f.slice(),m:s.m,b:s.b,h:s.h,w:s.w});
 const captured=h=>Math.min(oases.length,h>=20?3:h>=15?2:h>=10?1:0);
 const prod=s=>{let F=0;for(const l of s.f)F+=CROP_PROD[l];let oa=0;for(let i=0;i<captured(s.h);i++)oa+=oases[i];
  return F*gold*(1+0.05*s.m+0.05*s.b+oa/100*(1+(o.egypt?0.05*s.w:0)))};
 // primitive ops, each returns {cost,desc}
 const upLow=s=>{const i=s.f.length-1;const l=++s.f[i];s.f.sort((a,b)=>b-a);return {c:cost('crop',l),a:['field',l]}};
 const upHigh=s=>{const l=++s.f[0];return {c:cost('crop',l),a:['field',l]}};
 const raiseHigh=(s,to,ops)=>{while(s.f[0]<to)ops.push(upHigh(s))};
 const upB=(s,t)=>{const k=t==='mill'?'m':t==='bakery'?'b':t==='hm'?'h':'w';const l=++s[k];return {c:cost(t,l),a:[t,l]}};
 const hmTo=(s,to,ops)=>{let c=0;while(s.h<to){c+=upB(s,'hm').c}ops.push({c,a:['hm',to]})};
 const nextHM=h=>[10,15,20].find(t=>t>h&&(t/5-1)<=oases.length);
 const steps=[];
 for(let guard=0;guard<2000;guard++){
  const base=prod(S);const cands=[];
  const tryChain=build=>{const s=clone(S);const ops=[];if(build(s,ops)===false||!ops.length)return;const c=ops.reduce((a,x)=>a+x.c,0);const g=prod(s)-base;if(g<=0)return;cands.push({roi:c/g/24,first:ops[0]})};
  // fields: lowest +1
  if(S.f[S.f.length-1]<maxF)tryChain((s,ops)=>{ops.push(upLow(s))});
  // mill chains
  for(let L=S.m+1;L<=5;L++)tryChain((s,ops)=>{if(maxF<5)return false;raiseHigh(s,5,ops);while(s.m<L)ops.push(upB(s,'mill'))});
  for(let L=S.b+1;L<=5;L++)tryChain((s,ops)=>{if(maxF<10)return false;raiseHigh(s,5,ops);raiseHigh(s,10,ops);while(s.m<5)ops.push(upB(s,'mill'));while(s.b<L)ops.push(upB(s,'bakery'))});
  // hero's mansion thresholds
  for(const T of [10,15,20]){if(T<=S.h||(T/5-1)>oases.length)continue;
   tryChain((s,ops)=>{let t;while((t=nextHM(s.h))&&t<=T)hmTo(s,t,ops)})}
  // waterworks (Egyptians)
  if(o.egypt&&oases.length)for(let L=S.w+1;L<=20;L++)tryChain((s,ops)=>{if(s.h<10)hmTo(s,10,ops);while(s.w<L)ops.push(upB(s,'ww'))});
  if(!cands.length)break;
  let best=cands[0];for(const c of cands)if(c.roi<best.roi-1e-12)best=c;
  // apply first op on real state
  const a=best.first.a;const before={f:S.f.slice(),m:S.m,b:S.b,h:S.h,w:S.w,p:base};
  if(a[0]==='field'){ // which field? lowest if equal to lowest+1 else highest
   const low=S.f[S.f.length-1];if(a[1]===low+1)upLow(S);else upHigh(S)}
  else if(a[0]==='hm'){while(S.h<a[1])upB(S,'hm')}
  else upB(S,a[0]);
  steps.push({...before,act:a,roi:best.roi,cost:best.first.c});
 }
 steps.push({f:S.f.slice(),m:S.m,b:S.b,h:S.h,w:S.w,p:prod(S),act:['done'],roi:null,cost:0});
 return steps;
}
if(typeof module!=='undefined')module.exports={cropPlan,cost};
