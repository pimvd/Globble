// Het wegfilteren van voorwerpen buiten beeld mag niets zichtbaars veranderen: vergelijkt elk beeld met en zonder filter. Test ook herstel van de grafische context.
const {chromium}=require('playwright'),path=require('path'),A=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{const fout=[];
 for(const v of[{width:200,height:430},{width:420,height:300}]){const p=await b.newPage({viewport:v,reducedMotion:'reduce'});p.on('pageerror',e=>fout.push(e.message));await p.addInitScript(()=>localStorage.setItem('slokop.save','{"test":true}'));
 await p.goto('file://'+path.join(__dirname,'../www/index.html'));await p.waitForFunction(()=>self.slokop);
 const uit=await p.evaluate(()=>{self.requestAnimationFrame=()=>0;const g=slokop,gl=document.getElementById('c').getContext('webgl2'),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,uit=[];
  const foto=z=>{g.zeven(z);g.draw(0);const a=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,a);return a};
  const kijk=n=>{const a=foto(false),c=foto(true);let d=0;for(let i=0;i<a.length;i+=4)if(Math.abs(a[i]-c[i])+Math.abs(a[i+1]-c[i+1])+Math.abs(a[i+2]-c[i+2])>24)d++;uit.push([n,+(100*d/(w*h)).toFixed(3)])};
  for(const i of[0,9,14,95,109,188]){g.pre(i);kijk(i+' voorbeeld');g.begin();const E=g.s.EDGE;for(const[x,z]of[[0,-1],[1,0],[-1,-1]]){for(let q=0;q<90;q++)g.step(1/40,x,z);if(g.s.mode!=='play')break;kijk(i+' spelen '+x+','+z)}}return uit});
 const erg=uit.filter(u=>u[1]>.05);A.deepEqual(erg,[],'verschil in beeld (procent)');console.log(uit.length+' beelden gelijk, '+v.width+'x'+v.height);await p.close()}
 const p=await b.newPage({viewport:{width:200,height:400}});p.on('pageerror',e=>fout.push(e.message));await p.goto('file://'+path.join(__dirname,'../www/index.html'));await p.waitForFunction(()=>self.slokop);
 await p.evaluate(()=>{slokop.pre(0);slokop.begin();self.x=document.getElementById('c').getContext('webgl2').getExtension('WEBGL_lose_context');x.loseContext()});await p.waitForFunction(()=>slokop.s.mode==='pause');
 await p.evaluate(()=>x.restoreContext());await p.waitForTimeout(600);await p.click('#res');await p.waitForTimeout(500);A((await p.evaluate(()=>slokop.s.tris))>1000);A.deepEqual(fout,[]);console.log('beeld ok')}finally{await b.close()}})();
