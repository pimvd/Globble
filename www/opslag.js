// Bewaarde voortgang. Werkt als een kasboek per toestel, zodat iCloud twee toestellen kan samenvoegen
// zonder munten dubbel te tellen of kwijt te raken: per toestel staat er wat erbij kwam en eraf ging.
// Samenvoegen neemt per regel het hoogste getal; volgorde en herhaling maken dus niet uit.
const Opslag=(()=>{
const BASIS={munten:100,groter:2,extra:2,stop:2,magneet:2,reus:2},KRACHTEN=Object.keys(BASIS).slice(1);
const getal=x=>Number.isFinite(x)&&x>0?Math.floor(x):0,som=(S,k)=>Object.values(S.boek).reduce((a,b)=>a+(b[k]?b[k][0]-b[k][1]:0),0);
const saldo=(S,k)=>Math.max(0,BASIS[k]+som(S,k)+(k==='munten'?Object.values(S.betaald).reduce((a,n)=>a+n,0):0));
const boek=(S,k,n)=>{const b=S.boek[S.toestel]=S.boek[S.toestel]||{},r=b[k]=b[k]||[0,0];r[n>0?0:1]+=Math.abs(n)};
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
// maakt van alles wat ooit bewaard is (ook de eerste versie, en kapotte gegevens) een geldige voortgang
const lees=(o,toestel)=>{o=obj(o);const S={v:2,toestel:toestel||o.toestel||Math.random().toString(36).slice(2,12),ster:{},boek:{},betaald:{},test:!!o.test,geluid:o.geluid!==false};
 for(const[k,n]of Object.entries(obj(o.ster)))if(getal(n))S.ster[k]=Math.min(3,getal(n));
 if(o.v===2){for(const[d,b]of Object.entries(obj(o.boek))){S.boek[d]={};for(const k in BASIS)if(Array.isArray(b?.[k]))S.boek[d][k]=[getal(b[k][0]),getal(b[k][1])]}for(const[x,n]of Object.entries(obj(o.betaald)))S.betaald[x]=getal(n)}
 else{for(const k in BASIS){const n=k==='munten'?o.munten:obj(o.kracht)[k];if(Number.isFinite(n)&&n!==BASIS[k])boek(S,k,Math.max(0,Math.floor(n))-BASIS[k])}if(Array.isArray(o.betaald))for(const x of o.betaald)S.betaald[x]=0}
 Object.defineProperty(S,'munten',{get:()=>saldo(S,'munten')});Object.defineProperty(S,'kracht',{get:()=>Object.fromEntries(KRACHTEN.map(k=>[k,saldo(S,k)]))});return S};
// voegt B toe aan A
const voegToe=(A,B)=>{for(const k in B.ster)A.ster[k]=Math.max(A.ster[k]||0,B.ster[k]);for(const x in B.betaald)A.betaald[x]=Math.max(A.betaald[x]||0,B.betaald[x]);
 for(const d in B.boek){const a=A.boek[d]=A.boek[d]||{};for(const k in B.boek[d]){const r=a[k]||[0,0],b=B.boek[d][k];a[k]=[Math.max(r[0],b[0]),Math.max(r[1],b[1])]}}return A};
const orde=o=>Array.isArray(o)||!o||typeof o!=='object'?o:Object.fromEntries(Object.keys(o).sort().map(k=>[k,orde(o[k])]));
// wat naar iCloud gaat: geen instellingen van dit toestel, en altijd in dezelfde volgorde
const cloud=S=>JSON.stringify(orde({v:2,ster:S.ster,boek:S.boek,betaald:S.betaald}));
return{lees,boek,voegToe,cloud,BASIS}})();
if(typeof module!=='undefined')module.exports=Opslag;
