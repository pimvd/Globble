// Geluid: echte opnames (opnames.js, allemaal CC0) met een paar tonen uit code eronder. Werkt offline.
// maak(ctx, opnames) bouwt de geluiden op een AudioContext; test/geluid.js gebruikt dezelfde functie om ze te meten.
const Geluid=(()=>{
const MAX=30; // hooguit zoveel klanken tegelijk; daarboven vallen nieuwe weg
// waar dingen van gemaakt zijn: bepaalt welke opnames je hoort
const VAN={zacht:'tulp lavendel protea lotus bolhoed sombrero tapijt paraplu kabouter daruma',eten:'citroen sinaasappel praline sushi wafel stokbrood croissant pretzel worst pizza ijsje taco hotdog donut ananas dadels kaas noedels kruiden cactusje',papier:'friet waaier lampion lampionwit',glas:'theeglas theekop amfora vaas',hout:'klomp gitaar boemerang surfplank bank trommel djembe kokosnoot',houtgroot:'kraam boom',metaal:'paal bak scooter',metaalgroot:'lamp bus',fiets:'fiets riksja',auto:'auto tuktuk',water:'eend boot vis pinguin',veer:'voetbal honkbal kangoeroe',dier:'kat panda koala',grootdier:'kameel olifant',steen:'huis',bouw:'molen kerk paleis pagode hotel fort top'},STOF={};
for(const m in VAN)for(const n of VAN[m].split(' '))STOF[n]=m;
const stof=(naam,n=1)=>STOF[naam]||(n>4?'steen':'plop');
const maak=(ac,op={})=>{
 const uit=ac.createGain(),knijp=ac.createDynamicsCompressor(),eind=ac.createGain();uit.gain.value=1.7;knijp.threshold.value=-18;knijp.ratio.value=10;knijp.attack.value=.003;knijp.release.value=.18;eind.gain.value=.68;uit.connect(knijp);knijp.connect(eind);eind.connect(ac.destination);
 const ruisB=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);{const a=ruisB.getChannelData(0);let q=1;for(let i=0;i<a.length;i++){q=q*16807%2147483647;a[i]=q/1073741823-1}}
 let bezig=0;const laatst={};
 // een willekeurige opname uit een groep, nooit twee keer dezelfde achter elkaar en steeds net iets anders van toon
 const opname=(groep,{v=1,p=1,w=0,pan=0,s=.09}={})=>{const l=op[groep];if(!l||!l.length||bezig>=MAX)return false;let i=Math.floor(Math.random()*l.length);if(l.length>1&&i===laatst[groep])i=(i+1)%l.length;laatst[groep]=i;
  const b=ac.createBufferSource(),g=ac.createGain();b.buffer=l[i];b.playbackRate.value=p*(1-s+Math.random()*2*s);g.gain.value=v*.62;b.connect(g);let n=g;if(pan&&ac.createStereoPanner){n=ac.createStereoPanner();n.pan.value=Math.max(-.7,Math.min(.7,pan));g.connect(n)}n.connect(uit);bezig++;b.onended=()=>{bezig--;n.disconnect()};b.start(ac.currentTime+w);return true};
 const lijn=(p,l,t,d)=>{l=[l].flat();p.setValueAtTime(l[0],t);for(let i=1;i<l.length;i++)p.exponentialRampToValueAtTime(Math.max(1,l[i]),t+d*i/(l.length-1))};
 const klank=(bron,{d,v=.2,w=0,a=.004,fl},klaar)=>{const t=ac.currentTime+w,g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+Math.min(a,d/3));g.gain.setValueAtTime(v,t+Math.min(a,d/3)+d*.12);g.gain.exponentialRampToValueAtTime(v*.02,t+d);let n=bron;
  if(fl){const b=ac.createBiquadFilter();b.type=fl[0];lijn(b.frequency,fl[1],t,d);b.Q.value=fl[2]||1;n.connect(b);n=b}n.connect(g);g.connect(uit);bezig++;bron.onended=()=>{bezig--;g.disconnect();klaar&&klaar()};bron.start(t);bron.stop(t+d+.004)};
 // f: toonhoogte of lijst van toonhoogtes, d: duur, v: volume, w: wachttijd, s: golfvorm, fl: filter [soort, frequentie, scherpte], tr: trilling [snelheid, diepte]
 const toon=o=>{if(bezig>=MAX)return;const t=ac.currentTime+(o.w||0),b=ac.createOscillator();b.type=o.s||'sine';lijn(b.frequency,o.f,t,o.d);let l;if(o.tr){l=ac.createOscillator();const m=ac.createGain();l.frequency.value=o.tr[0];m.gain.value=o.tr[1];l.connect(m);m.connect(b.frequency);l.start(t);l.stop(t+o.d+.02)}klank(b,o,()=>l&&l.disconnect())};
 const ruis=o=>{if(bezig>=MAX)return;const b=ac.createBufferSource();b.buffer=ruisB;b.loop=true;klank(b,o)};
 const bel=(f,o={})=>{for(const[k,v]of[[1,.13],[2.01,.07],[2.98,.04]])toon({f:f*k,d:(o.d||.7)/k**.5,v:v*(o.v||1),w:o.w})};
 const dreun=(n,w=0)=>{const z=Math.min(1,n/10);toon({f:[105-30*z,36],d:.32+.35*z,v:.3,w,s:'triangle'});ruis({d:.25+.4*z,v:.07,w,fl:['lowpass',[900,120]]})};
 const slurp=(n,h,w=0)=>toon({f:[250/Math.pow(n,.3)*h,120/Math.pow(n,.3)*h,330/Math.pow(n,.3)*h],d:.17,v:.13,w});
 /* slokken: n is hoe groot het is (0,3 tot 10), h loopt op als je snel achter elkaar slokt, m is het materiaal */
 const groot=(n,pan)=>{opname('bouw',{v:.75,p:1.05-.03*n,w:.1,pan});dreun(n,.08)};
 const onder=(m,n,pan)=>opname(m,{v:.3,p:n<1?1.15:.95,pan,w:.02});
 const SLOK={
  klassiek(n,h,m,pan){if(n<1){if(!opname(m,{v:.62,p:(1.22-.2*n)*h**.3,pan}))toon({f:[440*h,860*h],d:.085,v:.2});if(Math.random()<.55)opname('plop',{v:.34,p:1.15*h**.6,pan,w:.02})}
   else if(n<4){opname(m,{v:.85,p:(1.1-.05*n)*h**.15,pan});slurp(n,h**.4,.03);if(Math.random()<.5)opname('plop',{v:.4,p:.62,w:.09,pan})}else{opname(m,{v:.9,p:.95,pan});groot(n,pan)}},
  boer(n,h,m,pan){opname('boer',{v:.85,p:Math.max(.55,1.4-.16*n)*h**.2,pan,s:.14});onder(m,n,pan);if(n>=4)groot(n,pan)},
  robot(n,h,m,pan){opname('robot',{v:.6,p:Math.max(.5,1.35-.15*n)*h**.4,pan});onder(m,n,pan);if(n>=4)groot(n,pan)},
  dier(n,h,m,pan){opname(n<4?'beest':'beestgroot',{v:.75,p:n<4?1.3-.14*n:.9,pan,s:.13});onder(m,n,pan);if(n>=4)groot(n,pan)},
  ruimte(n,h,m,pan){opname(n<4?'ruimte':'ruimtegroot',{v:.6,p:n<4?(1.3-.14*n)*h**.3:.85,pan,s:.13});onder(m,n,pan);if(n>=4)groot(n,pan)}};
 /* herkenbare geluiden bij de naam van het model, zachtjes erbovenop */
 const BIJ={eend:()=>[0,.15].forEach(x=>toon({f:[430,330],d:.12,v:.16,w:x,s:'sawtooth',fl:['bandpass',1150,3.5]})),fiets:()=>{bel(2100,{d:.35,v:.8});bel(2100,{d:.45,w:.13,v:.8})},riksja:()=>bel(1760,{v:.9}),tuktuk:()=>[0,.13].forEach(w=>toon({f:640,d:.09,v:.07,w,s:'square',fl:['lowpass',1800]})),
  auto:()=>[392,494].forEach(f=>toon({f,d:.24,v:.08,s:'square',fl:['lowpass',1500]})),bus:()=>[262,330].forEach(f=>toon({f,d:.42,v:.08,s:'square',fl:['lowpass',1100]})),boot:()=>[98,131].forEach(f=>toon({f,d:.95,v:.13,a:.08,s:'sawtooth',fl:['lowpass',520]})),
  trommel:()=>[0,.12,.2].forEach(w=>{toon({f:[190,85],d:.16,v:.28,w});ruis({d:.05,v:.06,w,fl:['bandpass',1400,1]})}),gitaar:()=>[330,415,494,659].forEach((f,i)=>toon({f,d:.5,v:.09,s:'triangle',w:i*.045})),kerk:()=>{bel(523,{d:1.4});bel(415,{d:1.6,w:.32})}};BIJ.djembe=BIJ.trommel;
 const S={
  slok:o=>(SLOK[o.pakket]||SLOK.klassiek)(o.n,o.h||1,o.stof||'plop',o.pan||0),bij:o=>BIJ[o.naam]&&BIJ[o.naam](),
  bouwwerk(){toon({f:[1000,140],d:1.05,v:.07});opname('houtgroot',{v:.8,p:.8,w:.15});opname('bouw',{v:1,p:.7,w:1});dreun(10,1);opname('steen',{v:.8,p:.7,w:1.12});opname('bouw',{v:.8,p:.85,w:1.25});opname('feest',{v:1,w:1.65,s:0})},
  groei:()=>opname('groei',{v:.75,s:.03}),gehaald:()=>opname('gehaald',{v:.9,s:.02}),
  sterren(o){[1,1.122,1.335].slice(0,o.n).forEach((p,i)=>opname('ster',{v:.75,p:1.25*p,w:.2+i*.34,s:0}));opname('munt',{v:.8,w:.4+o.n*.34});opname('munt',{v:.6,p:1.1,w:.55+o.n*.34})},
  opnieuw:()=>opname('opnieuw',{v:.75,s:.02}),aftellen:o=>opname('tik',{v:o.laatst?1.5:.95,p:o.laatst?1.25:1,s:0}),
  stop(){opname('stop',{v:.9,p:.8,s:0});opname('ster',{v:.35,p:2,w:.08,s:0});ruis({d:.8,v:.035,fl:['highpass',[7000,3000]]})},
  magneet(){opname('magneet',{v:.55,p:.7,s:0});toon({f:[90,150,120],d:.8,v:.13,s:'sawtooth',tr:[13,22],fl:['lowpass',[300,1000,400],2]})},
  reus(){opname('reus',{v:.7,p:.8,s:0});opname('bouw',{v:.4,p:.7,w:.1})},start:()=>opname('start',{v:.7,s:.04}),
  munt(){opname('munt',{v:.95});opname('munt',{v:.5,p:1.15,w:.1})},cadeau(){opname('papier',{v:.8});opname('cadeau',{v:.85,w:.15,s:.02});opname('munt',{v:.7,w:.6})},
  ontgrendel(){opname('ontgrendel',{v:.9,s:.02});opname('ster',{v:.4,p:1.7,w:.2,s:0})},knop:()=>opname('knop',{v:.5,s:.05})};
 return{speel:(naam,o={})=>S[naam]&&S[naam](o),namen:Object.keys(S),pakketten:Object.keys(SLOK),bij:Object.keys(BIJ),get bezig(){return bezig},eind}};

/* opnames uitpakken; dat kan al voordat de speler het scherm aanraakt */
let geladen=null;
const laad=()=>geladen=geladen||(async()=>{const C=self.OfflineAudioContext||self.webkitOfflineAudioContext,c=new C(1,1,44100),uit={};
 for(const g in OPNAMES)uit[g]=(await Promise.all(OPNAMES[g].map(async t=>{const s=atob(t),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);
  try{const b=await new Promise((ja,nee)=>{const p=c.decodeAudioData(a.buffer,ja,nee);p&&p.catch&&p.catch(nee)}),d=b.getChannelData(0);let i=0;while(i<d.length&&Math.abs(d[i])<.008)i++;i=Math.max(0,i-40);if(i<50)return b;
   const k=c.createBuffer(1,d.length-i,b.sampleRate);k.getChannelData(0).set(d.subarray(i));return k}catch(e){fout='opname '+g+': '+e;return null}}))).filter(Boolean);return uit})();
let ac=null,g=null,fout='',aan=()=>true,reeks=0,vorige=0,bijT=0;const buffers={};
const wek=()=>{try{if(!ac){// 'ambient': muziek van de speler loopt door en de stille modus van de iPhone wordt gerespecteerd
  try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(e){}
  ac=new(self.AudioContext||self.webkitAudioContext)();g=maak(ac,buffers);laad().then(b=>Object.assign(buffers,b)).catch(e=>{fout='laden: '+e})}if(ac.state!=='running'&&!document.hidden)ac.resume().catch(e=>{fout='hervatten: '+e})}catch(e){fout='starten: '+e}};
const speel=(naam,o)=>{if(g&&aan()&&ac.state==='running')try{g.speel(naam,o)}catch(e){fout=naam+': '+e}};
// alleen echte aanrakingen mogen op iOS geluid starten; pointerdown telt daar niet
if(self.document&&self.OPNAMES_LADEN!==false){setTimeout(()=>laad().catch(()=>{}),900);for(const e of['touchend','click','keydown'])document.addEventListener(e,wek,{capture:true,passive:true});document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend().catch(()=>{}):ac.resume().catch(()=>{})});
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(b&&!b.disabled)speel('knop')},true)}
return{maak,laad,stof,STOF,MAX,wek,speel,get toestand(){return{staat:ac&&ac.state,tijd:ac&&ac.currentTime,klaar:!!g,opnames:Object.values(buffers).flat().length,sessie:navigator.audioSession&&navigator.audioSession.type,fout}},zet:f=>aan=f,
 slok({n,naam,pakket,pan}){const nu=performance.now();if(nu-vorige<42)return;reeks=nu-vorige<450?Math.min(reeks+1,14):0;vorige=nu;speel('slok',{n,pakket,pan,stof:stof(naam,n),h:Math.pow(1.045,reeks)});if(naam&&g&&g.bij.includes(naam)&&nu-bijT>2200){bijT=nu;speel('bij',{naam})}}}})();

// Geluidspakketten voor het slokken; te koop met munten. Zelfde opbouw als skins.
const KLANKEN=[['klassiek','Levensecht',0,'#ff6a13','<circle cx="60" cy="68" r="30"/><circle cx="88" cy="36" r="10"/><circle cx="66" cy="24" r="5"/>'],['boer','Boeren',300,'#5cbf4a','<path d="M26 62q34-34 68 0q-34 44-68 0z"/><path d="M50 28q10-12 20 0M38 20q22-20 44 0" fill="none" stroke-width="7"/>'],['robot','Robot',500,'#5d7fa8','<path d="M34 46h52v44H34zM56 46V28h8v18z"/><circle cx="60" cy="24" r="8"/><path d="M44 58h10v10H44zM66 58h10v10H66zM46 77h28v6H46z" fill="#5d7fa8" stroke="none"/>'],['dier','Dieren',800,'#c9803c','<ellipse cx="60" cy="76" rx="23" ry="19"/><circle cx="32" cy="56" r="10"/><circle cx="50" cy="38" r="11"/><circle cx="71" cy="38" r="11"/><circle cx="89" cy="56" r="10"/>'],['ruimte','Ruimte',1200,'#5a35c0','<circle cx="60" cy="60" r="24"/><ellipse cx="60" cy="60" rx="46" ry="12" fill="none" stroke-width="7" transform="rotate(-22 60 60)"/>']]
.map(([id,naam,prijs,kleur,teken])=>({id:'snd-'+id,klank:id,naam,prijs,plaatje:'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="${kleur}"/><g fill="#fff8ea" stroke="#fff8ea" stroke-linecap="round" stroke-linejoin="round">${teken}</g></svg>`)}));
