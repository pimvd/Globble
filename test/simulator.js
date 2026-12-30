// Draait in de echte app op iOS (zie build.yml) en meldt of geluid en spel daar werken.
const wacht=ms=>new Promise(r=>setTimeout(r,ms)),uit={goed:false,ua:navigator.userAgent,fouten:[]};
try{
  // op een trage simulator is het spel na het opstarten nog aan het laden
  for(let i=0;i<180&&!window.slokop;i++)await wacht(500);
  const C=window.OfflineAudioContext||window.webkitOfflineAudioContext,op=await Geluid.laad(),namen=Geluid.maak(new C(1,100,44100));
  const meet=async(naam,f)=>{try{const c=new C(1,44100*2,44100),g=Geluid.maak(c,op);f(g);const a=(await c.startRendering()).getChannelData(0);let p=0;for(const v of a)p=Math.max(p,Math.abs(v));if(!(p>.015))uit.fouten.push(naam+' stil '+p)}catch(e){uit.fouten.push(naam+' '+e)}};
  for(const n of namen.namen)if(n!=='slok'&&n!=='bij')await meet(n,g=>g.speel(n,{n:3}));
  for(const k of namen.pakketten)for(const n of[.35,1.8,5])await meet('slok '+k+' '+n,g=>g.speel('slok',{n,pakket:k,h:1,stof:'hout'}));
  // het echte geluid van de app, met een meter op de uitgang
  uit.voor=Geluid.toestand;Geluid.wek();await wacht(1200);uit.na=Geluid.toestand;await wacht(500);uit.later=Geluid.toestand;
  const L=window.AudioContext||window.webkitAudioContext,c=new L(),g=Geluid.maak(c,op),m=c.createAnalyser();m.fftSize=2048;g.eind.connect(m);await c.resume();await wacht(400);uit.eigen={staat:c.state,tijd:c.currentTime,hz:c.sampleRate};
  const b=new Float32Array(2048);let piek=0;g.speel('slok',{n:5,pakket:'klassiek',h:1});for(let i=0;i<30;i++){await wacht(15);m.getFloatTimeDomainData(b);for(const v of b)piek=Math.max(piek,Math.abs(v))}uit.piek=piek;
  slokop.pre(0);slokop.begin();for(let i=0;i<400;i++){const s=slokop.s;let b=1e9,t;for(const o of slokop.objs)if(!o.s&&o.t.need<=s.R){const d=Math.hypot(o.x-s.hx,o.z-s.hz);if(d<b){b=d;t=o}}slokop.step(1/60,(t.x-s.hx)/b,(t.z-s.hz)/b)}uit.sessie=await App.geluidInfo();uit.gegeten=Object.values(slokop.s.tel).reduce((a,n)=>a+n,0);uit.eind=Geluid.toestand;
  uit.opnames=Object.values(op).flat().length;uit.goed=!uit.fouten.length&&uit.opnames===Object.values(OPNAMES).flat().length&&uit.later.staat==='running'&&uit.later.tijd>uit.na.tijd&&piek>.02&&uit.gegeten>0&&!uit.eind.fout;
}catch(e){uit.fouten.push('algemeen '+e+' '+(e.stack||''))}
return JSON.stringify(uit);
