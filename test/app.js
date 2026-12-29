// Speelt de iPhone-app na met een nep-Capacitor: opslag, muntaankopen, filmpjes en de Engelse vertaling. Gebruik: npm test
const {chromium}=require('playwright'),path=require('path'),A=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 const nieuw=async(taal,mock)=>{const c=await b.newContext({viewport:{width:390,height:844},locale:taal}),p=await c.newPage(),fout=[];p.setDefaultTimeout(20000);p.on('pageerror',e=>fout.push(e.message));
  if(mock)await p.addInitScript(()=>{const N=self.N={json:JSON.stringify({munten:7,kracht:{stop:9}}),open:[{transactie:'11',product:'com.pvd.globble.munten.klein'}],log:[],film:'ja',test:false};
   self.Capacitor={isNativePlatform:()=>true,nativePromise:async(pl,m,o)=>{N.log.push(m);if(pl==='Haptics')return;
    if(m==='laad')return{json:N.json};if(m==='bewaar'){N.json=o.json;return}if(m==='startReclame')return{test:N.test,privacyKnop:true};
    if(m==='beloning'){if(N.film==='fout')throw Error('x');return{verdiend:N.film==='ja'}}
    if(m==='producten')return{producten:o.ids.map((id,i)=>({id,prijs:'€ '+(i+1)}))};if(m==='openstaand')return{aankopen:N.open};
    if(m==='koop'){const a={transactie:'22',product:o.id};N.open.push(a);return{status:'gekocht',...a}}if(m==='afronden'){N.bijAfronden=N.json;N.open=N.open.filter(a=>a.transactie!==o.transactie)}}}});
  await p.goto('file://'+path.join(__dirname,'../www/index.html'));await p.waitForFunction(()=>self.slokop);return{p,fout,c}};
 // in de app
 {const{p,fout,c}=await nieuw('nl-NL',true),m=()=>p.evaluate(()=>JSON.parse(N.json).munten),wacht=f=>p.waitForFunction(f);
  await wacht(()=>!N.open.length);A.equal(await m(),507,'openstaande aankoop bijgeschreven bij opgeslagen munten');A.equal(JSON.parse(await p.evaluate(()=>N.bijAfronden)).munten,507,'eerst bewaard, dan afgerond');
  await p.evaluate(()=>slokop.ontvang([{transactie:'11',product:'com.pvd.globble.munten.klein'}]));A.equal(await m(),507,'zelfde aankoop telt niet dubbel');
  A(await p.isHidden('#testrij'),'geen testmodus met echte reclame');A(await p.isVisible('#keuze'));
  await p.click('#winkel');A.equal(await p.locator('#s-p button').count(),3);A((await p.textContent('#s-a')).startsWith('Filmpje'));
  await p.locator('#s-p button').nth(1).click();await wacht(()=>JSON.parse(N.json).munten===2007);await wacht(()=>!N.open.length);
  await p.click('#s-a');await wacht(()=>JSON.parse(N.json).munten===2047);A(await p.isHidden('#ad'));
  for(const f of['nee','fout']){await p.evaluate(f=>N.film=f,f);await p.click('#s-a');await p.waitForTimeout(150);A.equal(await m(),2047,'geen beloning: '+f)}
  A.deepEqual(fout,[]);await c.close()}
 // Engels: elke tekst vertaald
 {const{p,fout,c}=await nieuw('en-US');A.equal(await p.textContent('#landen h2'),'Netherlands');
  const mist=await p.evaluate(()=>{for(const l of LANDEN){t(l.naam);for(const k of['a','b','c','mid','bus','groot','top','eend','paal','bak','lamp','bank','boom','auto','kraam','boot','huis'])slokop.naam(l,k)}document.getElementById('winkel').click();document.getElementById('s-x').click();slokop.pre(0);slokop.begin();return[...(self.ONVERTAALD||[])]});A.deepEqual(mist,[]);
  const bron=['spel.js','index.html'].map(f=>require('fs').readFileSync(path.join(__dirname,'../www',f),'utf8')).join('\n'),EN=await p.evaluate(()=>EN);for(const x of bron.matchAll(/\bt\('([^']+)'/g))A(EN[x[1]],'vertaling mist: '+x[1]);
  A.deepEqual(fout,[]);await c.close()}
 console.log('app ok')}finally{await b.close()}})();
