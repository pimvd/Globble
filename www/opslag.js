// Bewaarde voortgang. Werkt als een kasboek per toestel, zodat iCloud twee toestellen kan samenvoegen
// zonder munten dubbel te tellen of kwijt te raken: per toestel staat er wat erbij kwam en eraf ging.
// Samenvoegen neemt per regel het hoogste getal; volgorde en herhaling maken dus niet uit.
const Opslag=(()=>{
const BASIS={munten:100,groter:2,extra:2,stop:2,magneet:2,reus:2,vrij:0},KRACHTEN=['groter','extra','stop','magneet','reus'];
const getal=x=>Number.isFinite(x)&&x>0?Math.floor(x):0,som=(S,k)=>Object.values(S.boek).reduce((a,b)=>a+(b[k]?b[k][0]-b[k][1]:0),0);
// Startpakket: staat onder een vaste sleutel in betaald, zodat herstellen of een tweede toestel het nooit dubbel geeft
const START={munten:1000,aantal:3},geefStart=S=>{if(S.betaald.startpakket)return false;S.betaald.startpakket=START.munten;S.skins.diamant=1;return true};
const saldo=(S,k)=>Math.max(0,BASIS[k]+som(S,k)+(k==='munten'?Object.values(S.betaald).reduce((a,n)=>a+n,0):k!=='vrij'&&S.betaald.startpakket?START.aantal:0));
const boek=(S,k,n)=>{const b=S.boek[S.toestel]=S.boek[S.toestel]||{},r=b[k]=b[k]||[0,0];r[n>0?0:1]+=Math.abs(n)};
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
// maakt van alles wat ooit bewaard is (ook de eerste versie, en kapotte gegevens) een geldige voortgang
const lees=(o,toestel)=>{o=obj(o);const S={v:2,toestel:toestel||o.toestel||Math.random().toString(36).slice(2,12),ster:{},boek:{},betaald:{},cadeau:{n:0,dag:''},gratis:{n:0,dag:''},vraag:{sinds:0,laatst:0,n:0},skins:{},skin:'klassiek',effect:'fx-geen',klank:'snd-klassiek',test:!!o.test,geluid:o.geluid!==false};
 for(const[k,n]of Object.entries(obj(o.ster)))if(getal(n))S.ster[k]=Math.min(3,getal(n));
 if(o.v===2){for(const[d,b]of Object.entries(obj(o.boek))){S.boek[d]={};for(const k in BASIS)if(Array.isArray(b?.[k]))S.boek[d][k]=[getal(b[k][0]),getal(b[k][1])]}for(const[x,n]of Object.entries(obj(o.betaald)))S.betaald[x]=getal(n)}
 else{for(const k in BASIS){const n=k==='munten'?o.munten:obj(o.kracht)[k];if(Number.isFinite(n)&&n!==BASIS[k])boek(S,k,Math.max(0,Math.floor(n))-BASIS[k])}if(Array.isArray(o.betaald))for(const x of o.betaald)S.betaald[x]=0}
 for(const[k,n]of Object.entries(obj(o.skins)))if(n)S.skins[k]=1;if(typeof o.skin==='string'&&(S.skins[o.skin]||/^land-/.test(o.skin)))S.skin=o.skin;if(typeof o.effect==='string'&&S.skins[o.effect])S.effect=o.effect;if(typeof o.klank==='string'&&S.skins[o.klank])S.klank=o.klank;
 {const v=obj(o.vraag);S.vraag={sinds:getal(v.sinds),laatst:getal(v.laatst),n:getal(v.n)}}
 {const g=obj(o.gratis);S.gratis={n:getal(g.n),dag:String(g.dag||'')}}
 {const c=obj(o.cadeau);S.cadeau={n:getal(c.n),dag:/^\d{4}-\d\d-\d\d$/.test(c.dag)?c.dag:''}}
 Object.defineProperty(S,'munten',{get:()=>saldo(S,'munten')});Object.defineProperty(S,'kracht',{get:()=>Object.fromEntries(KRACHTEN.map(k=>[k,saldo(S,k)]))});return S};
// voegt B toe aan A
// dagcadeau: wie het vaakst gepakt heeft wint, dus een verkeerd gezette klok blijft niet hangen
const voegToe=(A,B)=>{const a=A.cadeau,b=B.cadeau;if(b.n>a.n||b.n===a.n&&b.dag>a.dag)A.cadeau={...b};
 Object.assign(A.skins,B.skins);for(const k in B.ster)A.ster[k]=Math.max(A.ster[k]||0,B.ster[k]);for(const x in B.betaald)A.betaald[x]=Math.max(A.betaald[x]||0,B.betaald[x]);
 for(const d in B.boek){const a=A.boek[d]=A.boek[d]||{};for(const k in B.boek[d]){const r=a[k]||[0,0],b=B.boek[d][k];a[k]=[Math.max(r[0],b[0]),Math.max(r[1],b[1])]}}return A};
const orde=o=>Array.isArray(o)||!o||typeof o!=='object'?o:Object.fromEntries(Object.keys(o).sort().map(k=>[k,orde(o[k])]));
// wat naar iCloud gaat: geen instellingen van dit toestel, en altijd in dezelfde volgorde
const cloud=S=>JSON.stringify(orde({v:2,ster:S.ster,boek:S.boek,betaald:S.betaald,cadeau:S.cadeau,skins:S.skins}));
// Dagelijks cadeau: zeven stappen, daarna opnieuw. Een dag overslaan kost niets.
const CADEAUS=[20,25,30,35,40,50,60],datum=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const cadeauKlaar=(S,nu=new Date)=>{const c=S.cadeau.dag,morgen=new Date(nu);morgen.setDate(morgen.getDate()+1);return c<datum(nu)||c>datum(morgen)};
const pakCadeau=(S,keer=1,nu=new Date)=>{if(!cadeauKlaar(S,nu))return null;const stap=S.cadeau.n%7,w={munten:CADEAUS[stap]*keer,reus:stap===6?keer:0};S.cadeau={n:S.cadeau.n+1,dag:datum(nu)};boek(S,'munten',w.munten);if(w.reus)boek(S,'reus',w.reus);return w};
// Zonder reclame zijn de munten in de winkel gratis, maar hooguit vijf keer per dag.
const GRATIS=5,gratisOver=(S,nu=new Date)=>S.gratis.dag===datum(nu)?Math.max(0,GRATIS-S.gratis.n):GRATIS,neemGratis=(S,nu=new Date)=>{const o=gratisOver(S,nu);if(o)S.gratis={dag:datum(nu),n:GRATIS-o+1};return o>0};
// "Zonder reclame" vrijspelen voor zoveel munten (vrij = vrijgespeeld)
const VRIJ=10000,vrij=S=>saldo(S,'vrij')>0,kanVrij=S=>!vrij(S)&&S.munten>=VRIJ;
const speelVrij=S=>{if(!kanVrij(S))return false;boek(S,'munten',-VRIJ);boek(S,'vrij',1);return true};
// skins: gekochte staan in iCloud, welke je draagt kies je per toestel
const landSter=(S,naam)=>{let n=0;for(let i=1;i<=10;i++)n+=S.ster[naam+'-'+i]||0;return n};
const PAK={prijs:900,aantal:5},koopPak=S=>{if(S.munten<PAK.prijs)return false;boek(S,'munten',-PAK.prijs);for(const k of KRACHTEN)boek(S,k,PAK.aantal);return true};
const heeftSkin=(S,s)=>s.land!==undefined?landSter(S,s.naam)>=30:!s.prijs&&!s.pakket||!!S.skins[s.id],koopSkin=(S,s)=>{if(heeftSkin(S,s)||s.pakket||s.land!==undefined||S.munten<s.prijs)return false;boek(S,'munten',-s.prijs);S.skins[s.id]=1;return true};
// Vragen om een beoordeling: alleen na een goed gehaald level. De eerste keer na 4 gehaalde levels, of na 3 dagen en 2 levels;
// daarna hooguit eens per 60 dagen en pas na 10 nieuwe levels. Blijft op het toestel. Apple beslist of het venster echt verschijnt.
const DAG=864e5,magVragen=(S,sterren,nu=Date.now())=>{const v=S.vraag;v.sinds=v.sinds||nu;v.n++;const klaar=v.laatst?nu-v.laatst>=60*DAG&&v.n>=10:v.n>=4||v.n>=2&&nu-v.sinds>=3*DAG;if(!klaar||sterren<2)return false;v.laatst=nu;v.n=0;return true};
return{magVragen,START,geefStart,landSter,PAK,koopPak,heeftSkin,koopSkin,VRIJ,vrij,kanVrij,speelVrij,gratisOver,neemGratis,CADEAUS,cadeauKlaar,pakCadeau,lees,boek,voegToe,cloud,BASIS}})();
if(typeof module!=='undefined')module.exports=Opslag;
