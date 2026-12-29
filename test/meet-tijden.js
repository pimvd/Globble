// Speelt elk level automatisch en schrijft tijden.js. Gebruik: npm run tijden, of npm run check om alleen te controleren.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),dir=path.join(__dirname,'../www'),WORKERS=4,check=process.argv.includes('--check');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const run=async w=>{const p=await b.newPage({viewport:{width:200,height:300}});p.on('pageerror',e=>console.log('ERR',e.message));
 await p.addInitScript(()=>{localStorage.setItem('slokop.save','{"test":true}');self.requestAnimationFrame=()=>0});
 await p.goto('file://'+dir+'/index.html');await p.waitForFunction(()=>self.slokop);
 return p.evaluate(([w,W])=>{const g=slokop,out=[];for(let i=w;i<LANDEN.length*PER_LAND;i+=W){g.pre(i);g.begin();g.zet(400);let ix=0,iz=0,n=0;const L=g.lev;
  while(g.s.mode==='play'&&!g.s.einde&&g.s.left>1){if(n++%8===0){const s=g.s;let bv=0,t;for(const o of g.objs)if(!o.s&&o.t.need<=s.R){const d=Math.hypot(o.x-s.hx,o.z-s.hz),want=(L.doel[o.k]||0)>(s.tel[o.k]||0),v=((o.t.pts||1)*(want?1:.35)+(want?40:0))/(d+2+s.R);if(v>bv){bv=v;t=o}}
    if(t){const d=Math.hypot(t.x-s.hx,t.z-s.hz)||1;ix=(t.x-s.hx)/d;iz=(t.z-s.hz)/d}}g.step(1/40,ix,iz)}
  out.push([i,g.s.einde?+g.s.klok.toFixed(1):null,L.naam,JSON.stringify(L.doel),L.tijd])}return out},[w,WORKERS])};
const all=(await Promise.all(Array.from({length:WORKERS},(_,w)=>run(w)))).flat().sort((a,b)=>a[0]-b[0]);await b.close();
const bad=all.filter(a=>a[1]===null);console.log(all.length+' levels, niet gehaald: '+bad.length);bad.forEach(a=>console.log(a.join(' ')));
if(check){const krap=all.filter(a=>a[1]*1.7>a[4]);console.log('te krap: '+krap.length);if(bad.length||krap.length)process.exitCode=1}else fs.writeFileSync(dir+'/tijden.js','// Gemaakt door test/meet-tijden.js: seconden die de automatische speler nodig heeft, per level.\nself.TIJDEN='+JSON.stringify(all.map(a=>a[1]))+';\n');
const per={};for(const a of all)(per[a[2]]=per[a[2]]||[]).push(a[1]);for(const k in per)console.log(k,'bot',Math.min(...per[k]),'-',Math.max(...per[k]))})()
