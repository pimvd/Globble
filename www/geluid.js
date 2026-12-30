// Alle geluiden, gemaakt in code: geen bestanden, dus offline en rechtenvrij.
// maak(ctx) bouwt de geluiden op een AudioContext; test/geluid.js gebruikt dezelfde functie om ze te meten.
const Geluid=(()=>{
const MAX=26; // hooguit zoveel klanken tegelijk; daarboven vallen nieuwe weg
const maak=ac=>{
 const uit=ac.createGain(),knijp=ac.createDynamicsCompressor(),eind=ac.createGain();uit.gain.value=1.7;knijp.threshold.value=-20;knijp.ratio.value=12;knijp.attack.value=.002;knijp.release.value=.16;eind.gain.value=.8;uit.connect(knijp).connect(eind).connect(ac.destination);
 const ruisB=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);{const a=ruisB.getChannelData(0);let q=1;for(let i=0;i<a.length;i++){q=q*16807%2147483647;a[i]=q/1073741823-1}}
 let bezig=0;
 const lijn=(p,l,t,d)=>{l=[l].flat();p.setValueAtTime(l[0],t);for(let i=1;i<l.length;i++)p.exponentialRampToValueAtTime(Math.max(1,l[i]),t+d*i/(l.length-1))};
 const klank=(bron,{d,v=.2,w=0,a=.004,fl},klaar)=>{const t=ac.currentTime+w,g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+Math.min(a,d/3));g.gain.setValueAtTime(v,t+Math.min(a,d/3)+d*.12);g.gain.exponentialRampToValueAtTime(v*.02,t+d);let n=bron;
  if(fl){const b=ac.createBiquadFilter();b.type=fl[0];lijn(b.frequency,fl[1],t,d);b.Q.value=fl[2]||1;n.connect(b);n=b}n.connect(g).connect(uit);bezig++;bron.onended=()=>{bezig--;g.disconnect();klaar&&klaar()};bron.start(t);bron.stop(t+d+.004)};
 // f: toonhoogte of lijst van toonhoogtes, d: duur, v: volume, w: wachttijd, s: golfvorm, fl: filter [soort, frequentie, scherpte], tr: trilling [snelheid, diepte]
 const toon=o=>{if(bezig>=MAX)return;const t=ac.currentTime+(o.w||0),b=ac.createOscillator();b.type=o.s||'sine';lijn(b.frequency,o.f,t,o.d);let l;if(o.tr){l=ac.createOscillator();const m=ac.createGain();l.frequency.value=o.tr[0];m.gain.value=o.tr[1];l.connect(m).connect(b.frequency);l.start(t);l.stop(t+o.d+.02)}klank(b,o,()=>l&&l.disconnect())};
 const ruis=o=>{if(bezig>=MAX)return;const b=ac.createBufferSource();b.buffer=ruisB;b.loop=true;klank(b,o)};
 const rij=(l,stap,o)=>l.forEach((f,i)=>toon({...o,f,w:(o.w||0)+i*stap}));
 const bel=(f,o={})=>{for(const[k,v]of[[1,.13],[2.01,.07],[2.98,.04]])toon({f:f*k,d:(o.d||.7)/k**.5,v:v*(o.v||1),w:o.w})};
 const dreun=(n,w=0)=>{const z=Math.min(1,n/10);toon({f:[120-40*z,34],d:.35+.4*z,v:.42,w,s:'triangle'});ruis({d:.3+.4*z,v:.16+.1*z,w,fl:['lowpass',[1100,140]]});for(let i=0;i<4;i++)ruis({d:.05,v:.05,w:w+.06+i*.06+Math.random()*.03,fl:['bandpass',2200+Math.random()*2500,6]})};
 const kat=(w=0)=>toon({f:[520,880,640,430],d:.42,v:.34,w,s:'sawtooth',fl:['bandpass',[900,1900,1000],2.2]}),eend=(w=0)=>[0,.15].forEach(x=>toon({f:[430,330],d:.12,v:.22,w:w+x,s:'sawtooth',fl:['bandpass',1150,3.5]}));
 /* slokken: n is hoe groot het is (0,3 tot 10), h loopt op als je snel achter elkaar slokt */
 const SLOK={
  klassiek(n,h){if(n<1){const f=560/Math.pow(1+n,.8)*h;toon({f:[f,f*1.95],d:.085,v:.2})}else if(n<4){const f=300/Math.pow(n,.35)*h**.5;toon({f:[f,f*.5,f*1.35],d:.19,v:.3});ruis({d:.12,v:.06,fl:['lowpass',900]})}else{toon({f:[170,80,210],d:.26,v:.3});dreun(n,.09)}},
  boer(n,h){const d=.16+Math.min(.5,n*.09);toon({f:[(118-n*6)*h**.3,(82-n*4)],d,v:.3,s:'sawtooth',tr:[31-n*1.4,17],fl:['lowpass',[700,1000,420],2.5]});if(n>=4)dreun(n,.12)},
  robot(n,h){const f=(620/Math.pow(1+n,.7))*h;[1,1.5,.75].forEach((k,i)=>toon({f:f*k,d:.055,v:.075,w:i*.05,s:'square',fl:['lowpass',2600]}));if(n>=4){toon({f:[900,60],d:.5,v:.09,s:'square',fl:['lowpass',[2400,200]]});dreun(n,.1)}},
  dier(n,h){if(n<.45)toon({f:[1500*h**.4,2300*h**.4,1800],d:.09,v:.18});else if(n<1)eend();else if(n<2.2)kat();else if(n<4){toon({f:[330,150],d:.15,v:.5,s:'sawtooth',fl:['bandpass',700,1.4]});ruis({d:.09,v:.09,fl:['bandpass',900,1]})}else{toon({f:[150,185,120],d:.75,v:.24,s:'sawtooth',fl:['lowpass',[380,800,300],2]});dreun(n,.2)}},
  ruimte(n,h){const f=1500/Math.pow(1+n,.55)*h**.5;for(const[w,v]of[[0,.16],[.11,.07],[.22,.03]])toon({f:[f,f*.16],d:.17,v,w});if(n>=4){toon({f:[70,260,40],d:.9,v:.22,s:'triangle',tr:[7,14]});dreun(n,.1)}}};
 /* opvallende dingen: hoort bij de naam van het model */
 const BIJ={eend,kat,fiets:()=>{bel(2100,{d:.35});bel(2100,{d:.45,w:.13})},riksja:()=>bel(1760),scooter:()=>toon({f:[170,290,220],d:.38,v:.17,s:'sawtooth',fl:['lowpass',900]}),tuktuk:()=>[0,.13].forEach(w=>toon({f:640,d:.09,v:.08,w,s:'square',fl:['lowpass',1800]})),
  kameel:()=>toon({f:[170,240,130],d:.6,v:.34,s:'sawtooth',tr:[22,14],fl:['bandpass',520,1.4]}),olifant:()=>toon({f:[310,640,520,760],d:.55,v:.3,s:'sawtooth',tr:[24,16],fl:['bandpass',[900,1700],1.2]}),kangoeroe:()=>toon({f:[150,430,210,390],d:.36,v:.24}),
  auto:()=>[392,494].forEach(f=>toon({f,d:.24,v:.1,s:'square',fl:['lowpass',1500]})),bus:()=>[262,330].forEach(f=>toon({f,d:.42,v:.08,s:'square',fl:['lowpass',1100]})),boot:()=>[98,131].forEach(f=>toon({f,d:.95,v:.15,a:.08,s:'sawtooth',fl:['lowpass',520]})),
  trommel:()=>[0,.12,.2].forEach(w=>{toon({f:[190,85],d:.16,v:.28,w});ruis({d:.05,v:.06,w,fl:['bandpass',1400,1]})}),gitaar:()=>rij([330,415,494,659],.045,{d:.5,v:.09,s:'triangle'}),kerk:()=>{bel(523,{d:1.4});bel(415,{d:1.6,w:.32})},pinguin:()=>[0,.12].forEach(w=>toon({f:[700,520],d:.1,v:.13,w,s:'square',fl:['bandpass',1000,2]})),
  paraplu:()=>ruis({d:.22,v:.5,fl:['bandpass',[500,2600],1.5]}),voetbal:()=>toon({f:[260,120],d:.13,v:.3}),molen:()=>toon({f:[120,190,110,170],d:.7,v:.4,s:'sawtooth',fl:['bandpass',600,3]})};BIJ.djembe=BIJ.trommel;
 const S={
  slok:o=>(SLOK[o.pakket]||SLOK.klassiek)(o.n,o.h||1),bij:o=>BIJ[o.naam]&&BIJ[o.naam](),
  bouwwerk(){toon({f:[1300,150],d:1.15,v:.12});dreun(10,1.05);dreun(10,1.22);rij([523,659,784,1047],.11,{d:.45,v:.13,w:1.5,s:'triangle'});[523,784,1047].forEach(f=>toon({f,d:.9,v:.08,w:1.98,s:'triangle'}))},
  groei:()=>rij([392,494,587,784],.065,{d:.2,v:.13,s:'triangle'}),gehaald:()=>rij([523,659,784,1047],.09,{d:.3,v:.14,s:'triangle'}),
  sterren(o){[784,988,1319].slice(0,o.n).forEach((f,i)=>{bel(f,{w:.2+i*.32,d:.8});ruis({d:.12,v:.025,w:.2+i*.32,fl:['highpass',6000]})});munten(.35+o.n*.32)},
  opnieuw:()=>rij([392,330,262],.17,{d:.32,v:.12,s:'triangle'}),
  aftellen:o=>toon({f:o.laatst?1175:880,d:.07,v:o.laatst?.24:.15,s:'triangle'}),
  stop(){rij([1568,1319,1047,784],.06,{d:.5,v:.07});ruis({d:.8,v:.05,fl:['highpass',[7000,3000]]})},
  magneet:()=>toon({f:[90,150,120],d:.85,v:.2,s:'sawtooth',tr:[13,22],fl:['lowpass',[300,1300,400],3]}),
  reus(){toon({f:[80,330],d:.6,v:.26,s:'sawtooth',fl:['lowpass',[300,1700]]});rij([262,392,523],.13,{d:.35,v:.1,w:.18,s:'triangle'})},
  start(){toon({f:[200,520],d:.2,v:.2,s:'triangle'})},
  munt:()=>munten(0),cadeau(){ruis({d:.25,v:.06,fl:['bandpass',[1500,5000],1]});rij([523,784,659,1047],.09,{d:.35,v:.12,w:.12,s:'triangle'});munten(.5)},
  ontgrendel(){toon({f:[180,240],d:.05,v:.2,s:'square',fl:['lowpass',900]});rij([587,880,1175],.08,{d:.4,v:.12,w:.09,s:'triangle'})},
  knop:()=>toon({f:[620,480],d:.045,v:.07,s:'triangle'})};
 function munten(w){[0,.07,.15].forEach(x=>{toon({f:1976,d:.05,v:.05,w:w+x,s:'square',fl:['lowpass',5000]});toon({f:2637,d:.16,v:.05,w:w+x+.04,s:'square',fl:['lowpass',5000]})})}
 return{speel:(naam,o={})=>S[naam]&&S[naam](o),namen:Object.keys(S),pakketten:Object.keys(SLOK),bij:Object.keys(BIJ),get bezig(){return bezig},eind}};

let ac=null,g=null,fout='',aan=()=>true,reeks=0,vorige=0,bijT=0;
// 'ambient': muziek van de speler loopt door en de stille modus van de iPhone wordt gerespecteerd
const wek=()=>{try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(e){}try{if(!ac){ac=new(self.AudioContext||self.webkitAudioContext)();g=maak(ac)}if(ac.state!=='running'&&!document.hidden)ac.resume().catch(e=>{fout='hervatten: '+e})}catch(e){fout='starten: '+e}};
const speel=(naam,o)=>{if(g&&aan()&&ac.state==='running')try{g.speel(naam,o)}catch(e){fout=naam+': '+e}};
// alleen echte aanrakingen mogen op iOS geluid starten; pointerdown telt daar niet
if(self.document){for(const e of['touchend','click','keydown'])document.addEventListener(e,wek,{capture:true,passive:true});document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend().catch(()=>{}):ac.resume().catch(()=>{})});
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(b&&!b.disabled)speel('knop')},true)}
return{maak,MAX,wek,speel,get toestand(){return{staat:ac&&ac.state,tijd:ac&&ac.currentTime,klaar:!!g,sessie:navigator.audioSession&&navigator.audioSession.type,fout}},zet:f=>aan=f,
 slok(n,naam,pakket){const nu=performance.now();if(nu-vorige<38)return;reeks=nu-vorige<450?Math.min(reeks+1,14):0;vorige=nu;speel('slok',{n,pakket,h:Math.pow(1.045,reeks)});if(naam&&g&&g.bij.includes(naam)&&nu-bijT>1100){bijT=nu;speel('bij',{naam})}}}})();

// Geluidspakketten voor het slokken; te koop met munten. Zelfde opbouw als skins.
const KLANKEN=[['klassiek','Plop',0,'#ff6a13','<circle cx="60" cy="68" r="30"/><circle cx="88" cy="36" r="10"/><circle cx="66" cy="24" r="5"/>'],['boer','Boeren',300,'#5cbf4a','<path d="M26 62q34-34 68 0q-34 44-68 0z"/><path d="M50 28q10-12 20 0M38 20q22-20 44 0" fill="none" stroke-width="7"/>'],['robot','Robot',500,'#5d7fa8','<path d="M34 46h52v44H34zM56 46V28h8v18z"/><circle cx="60" cy="24" r="8"/><path d="M44 58h10v10H44zM66 58h10v10H66zM46 77h28v6H46z" fill="#5d7fa8" stroke="none"/>'],['dier','Dieren',800,'#c9803c','<ellipse cx="60" cy="76" rx="23" ry="19"/><circle cx="32" cy="56" r="10"/><circle cx="50" cy="38" r="11"/><circle cx="71" cy="38" r="11"/><circle cx="89" cy="56" r="10"/>'],['ruimte','Ruimte',1200,'#5a35c0','<circle cx="60" cy="60" r="24"/><ellipse cx="60" cy="60" rx="46" ry="12" fill="none" stroke-width="7" transform="rotate(-22 60 60)"/>']]
.map(([id,naam,prijs,kleur,teken])=>({id:'snd-'+id,klank:id,naam,prijs,plaatje:'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="${kleur}"/><g fill="#fff8ea" stroke="#fff8ea" stroke-linecap="round" stroke-linejoin="round">${teken}</g></svg>`)}));
