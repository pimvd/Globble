// Een aap die willekeurig op alles tikt en sleept. Na elke stap moet het spel in een geldige toestand zijn. Gebruik: node test/aap.js [startgetal]
const {chromium}=require('playwright'),path=require('path'),A=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{const p=await b.newPage({viewport:{width:240,height:480}}),fout=[];p.on('pageerror',e=>fout.push(e.stack));
 await p.addInitScript(()=>{localStorage.setItem('slokop.save','{"test":true}');const ec=self.setInterval;self.setInterval=(f,t)=>ec(f,t/20);
  self.Capacitor={isNativePlatform:()=>true,nativePromise:async(pl,m,o)=>{await new Promise(r=>setTimeout(r,Math.random()*40));if(m==='laad')return{json:'{"test":true}',toestel:'aap'};if(m==='bezit'||m==='herstel')return{ids:Math.random()<.2?['com.pvd.globble.zonderreclame']:[]};if(m==='startReclame')return{test:true,privacyKnop:true};if(m==='beloning'){if(Math.random()<.3)throw Error();return{verdiend:Math.random()<.7}}if(m==='producten')return{producten:o.ids.map(id=>({id,prijs:'€ 1'}))};if(m==='openstaand')return{aankopen:[]};if(m==='cloudLaad')return{json:''};if(m==='koop')return Math.random()<.5?{status:'geannuleerd'}:{status:'gekocht',transactie:String(Math.random()),product:o.id}}}});
 await p.goto('file://'+path.join(__dirname,'../www/index.html'));await p.waitForFunction(()=>self.slokop);
 const uit=await p.evaluate(async seed=>{let q=seed;const rnd=()=>(q=(q*16807)%2147483647)/2147483647,g=slokop,mis=[],gezien={};const eind=performance.now()+20000;let n=0;
  while((performance.now()<eind||performance.now()<eind+25000&&!['play','pause','kaart','pre','lose'].every(m=>gezien[m]))&&!mis.length){n++;const top=e=>{const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;const z=document.elementFromPoint(x,y);return z&&(z===e||e.contains(z))};
   const ks=[...document.querySelectorAll('button')].filter(e=>!e.disabled&&e.offsetParent&&e.id!=='keuze'&&top(e));
   if(g.s.mode==='play'&&rnd()<.75){for(let i=0;i<60&&g.s.mode==='play';i++)g.step(1/30,Math.cos(n),Math.sin(n));if(rnd()<.15&&g.s.mode==='play'&&!g.lev.zen)g.zet(.01)}
   else if(ks.length)ks[Math.floor(rnd()*ks.length)].click();else if(rnd()<.2)dispatchEvent(new Event('globbleCloud'));
   for(const c of document.querySelectorAll('.card:not([hidden])'))if(rnd()<.3)c.scrollTop=rnd()*900;
   if(g.s.mode==='kaart'&&rnd()<.3)document.getElementById('kaart').scrollTop=rnd()*20000;
   await new Promise(r=>setTimeout(r,rnd()*30));const s=g.s;gezien[s.mode]=(gezien[s.mode]||0)+1;
   const open=['kaart','pre','paused','win','lose','shop','gift','instel'].filter(i=>!document.getElementById(i).hidden),hud=!document.getElementById('hud').hidden;
   const goed={play:!open.length&&hud,pause:open+''==='paused',kaart:open.includes('kaart'),pre:open+''==='pre'||open+''==='shop',win:open+''==='win',lose:open+''==='lose'||open+''==='shop'}[s.mode];
   if(!goed||![s.R,s.hx,s.hz,g.lev?.zen&&s.left===Infinity?0:s.left,s.pts,s.munten].every(Number.isFinite)||s.munten<0)mis.push(n+': '+s.mode+' / '+open+' / hud '+hud+' / '+JSON.stringify([s.R,s.left,s.munten]))}
  return{n,gezien,mis}},+(process.argv[2]||7));console.log(JSON.stringify(uit));A.deepEqual(uit.mis,[]);A.deepEqual(fout,[]);for(const m of['play','pause','kaart','pre','lose'])A(uit.gezien[m],'niet bezocht: '+m);console.log('aap ok')}finally{await b.close()}})();
