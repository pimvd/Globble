// Speelt elke Grand Tour automatisch en schrijft tourtijden.js; met --check met de echte klok en ruimte over. --zen=<land> speelt een Zen-ronde tot alles op is.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),dir=path.join(__dirname,'../www'),check=process.argv.includes('--check'),zen=process.argv.find(a=>a.startsWith('--zen=')),W=4;
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const run=async w=>{const p=await b.newPage({viewport:{width:200,height:300}});p.setDefaultTimeout(100000);p.on('pageerror',e=>{console.log('ERR',e.message);process.exitCode=1});
 await p.addInitScript(()=>{localStorage.setItem('slokop.save','{"test":true}');self.requestAnimationFrame=()=>0});await p.goto('file://'+dir+'/index.html');await p.waitForFunction(()=>self.slokop);
 return p.evaluate(([w,W,check,zen])=>{const g=slokop,out=[],nL=LANDEN.length;for(let c=zen?w:w;c<nL;c+=zen?nL:W){g.pre(nL*PER_LAND+c+(zen?nL:0));g.begin();if(!check&&!zen)g.zet(1500);let ix=0,iz=0,n=0,krap=1e9;const t=[],stad=g.objs,tot=stad.length;
  while(g.s.mode==='play'&&!g.s.einde&&g.s.klok<900){const s=g.s;if(n++%8===0){let bv=0,o1;for(const o of stad)if(!o.s&&o.past<=s.R){const d=Math.hypot(o.x-s.hx,o.z-s.hz),v=((o.t.pts||1)+(o.k==='top'?400:0))/(zen?(d+1)**2:d+2+s.R);if(v>bv){bv=v;o1=o}}if(o1){const d=Math.hypot(o1.x-s.hx,o1.z-s.hz)||1;ix=(o1.x-s.hx)/d;iz=(o1.z-s.hz)/d}}
   const voor=s.lvl;krap=Math.min(krap,s.left);g.step(1/40,ix,iz);for(const m of TOURMATEN)if(voor<m&&g.s.lvl>=m)t.push(+g.s.klok.toFixed(1))}
  out.push({c,t:[...t,+g.s.klok.toFixed(1)],ok:!!g.s.einde,krap:+krap.toFixed(1),over:+g.s.left.toFixed(0),tijd:g.lev.tijd,start:g.lev.start,tot,mode:g.s.mode})}return out},[w,W,check,!!zen])};
if(zen){const[r]=await run(+zen.slice(6));console.log(JSON.stringify(r));if(!r.ok)process.exitCode=1;await b.close();return}
const all=(await Promise.all([0,1,2,3].map(run))).flat().sort((a,b)=>a.c-b.c);await b.close();for(const r of all)console.log(JSON.stringify(r));
const mis=all.filter(r=>!r.ok||check&&(r.over/r.tijd<.4||r.krap<8));if(mis.length){console.log('niet goed: '+mis.map(r=>r.c));process.exitCode=1}else console.log('tour ok');
if(!check&&!mis.length)fs.writeFileSync(dir+'/tourtijden.js','// Gemaakt door test/tour.js: seconden van de automatische speler tot maat 3, 5, 7, 9 en het bouwwerk, per land.\nself.TOURTIJDEN='+JSON.stringify(all.map(r=>r.t))+';\n')})();
