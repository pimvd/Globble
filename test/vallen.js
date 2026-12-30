// Controleert of dingen geloofwaardig vallen: recht naar beneden als het gat er in één keer onder zit, kiepend als het langzaam vanaf de zijkant komt.
const {chromium}=require('playwright'),path=require('path'),A=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{const p=await b.newPage({viewport:{width:200,height:300}}),fout=[];p.on('pageerror',e=>fout.push(e.message));await p.addInitScript(()=>localStorage.setItem('slokop.save','{"test":true}'));
 await p.goto('file://'+path.join(__dirname,'../www/index.html'));await p.waitForFunction(()=>self.slokop);
 const uit=await p.evaluate(()=>{self.requestAnimationFrame=()=>0;const g=slokop,uit={};
  // één ding alleen, op een lege plek; hoek = aantal graden dat het schuin hangt als het voor driekwart in de grond zit
  const proef=(k,snelheid,vanaf=[-1,0])=>{const l=[];for(let r=0;r<12;r++){g.pre(9);g.begin();for(let i=0;i<80;i++)g.step(1/40,0,0);const o=g.objs.find(o=>o.k===k&&o.t.need<=g.s.R&&!o.s);for(const x of g.objs)if(x!==o)x.s=2;o.x=0;o.z=0;const R=g.s.R,n=o.t.need;let q=snelheid?R+n:0,t=0;
    while(o.s<2&&t++<900){g.zetGat(vanaf[0]*q,vanaf[1]*q);g.step(1/60,0,0);if(snelheid)q=Math.max(-R*.15,q-snelheid/60);if(o.s===1&&o.y<-.75*o.h)break}
    if(!o.q){l.push([999,0,0]);continue}const e=o.q,ux=2*(e.x*e.y-e.w*e.z),uy=1-2*(e.x*e.x+e.z*e.z),uz=2*(e.y*e.z+e.w*e.x);l.push([Math.acos(Math.max(-1,Math.min(1,uy)))*180/Math.PI,ux,uz])}
   const m=i=>l.reduce((a,x)=>a+x[i],0)/l.length;return{hoek:+m(0).toFixed(1),x:+m(1).toFixed(2),z:+m(2).toFixed(2),hoeken:new Set(l.map(x=>x[0].toFixed(2))).size}};
  for(const k of['paal','lamp','fiets','auto','boom'].map(k=>k==='fiets'?'mid':k))uit[k]={recht:proef(k,0),snel:proef(k,60),traag:proef(k,1.2)};uit.links=proef('lamp',1.2,[-1,0]);uit.rechts=proef('lamp',1.2,[1,0]);uit.voor=proef('lamp',1.2,[0,1]);uit.achter=proef('lamp',1.2,[0,-1]);return uit});
 if(process.argv.includes('-v'))console.log(JSON.stringify(uit,null,1).replace(/\n\s{3,}/g,' '));
 for(const k of['paal','lamp','mid','auto','boom']){const u=uit[k];A(u.recht.hoek<12,k+' valt niet recht: '+u.recht.hoek);A(u.snel.hoek<22,k+' kantelt te veel bij snel eronder schuiven: '+u.snel.hoek);A(u.traag.hoek>u.snel.hoek+7,k+' kiept niet over de rand: '+u.traag.hoek+' tegen '+u.snel.hoek);A(u.traag.hoeken>6,k+' valt steeds hetzelfde')}
 A(uit.links.x<-.1&&uit.rechts.x>.1&&uit.voor.z>.1&&uit.achter.z<-.1,'kiept naar het gat toe, van alle kanten');A.deepEqual(fout,[]);console.log('vallen ok')}finally{await b.close()}})();
