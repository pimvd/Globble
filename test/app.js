// Speelt de iPhone-app na met een nep-Capacitor: opslag, muntaankopen, filmpjes en de Engelse vertaling. Gebruik: npm test
const {chromium}=require('playwright'),path=require('path'),A=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 const nieuw=async(taal,mock,begin)=>{const c=await b.newContext({viewport:{width:390,height:844},locale:taal}),p=await c.newPage(),fout=[];p.setDefaultTimeout(20000);p.on('pageerror',e=>fout.push(e.message));
  if(mock)await p.addInitScript(()=>{const N=self.N={json:JSON.stringify({munten:7,kracht:{stop:9}}),open:[{transactie:'11',product:'com.pvd.globble.munten.klein'}],log:[],film:'ja',test:false};
   self.Capacitor={isNativePlatform:()=>true,nativePromise:async(pl,m,o)=>{N.log.push(m);if(pl==='Haptics')return;
    if(m==='laad')return{json:N.json,toestel:N.id||'iphone'};if(m==='cloudLaad')return{json:N.cloud||''};if(m==='cloudBewaar'){N.cloud=o.json;return}if(m==='bewaar'){N.json=o.json;return}if(m==='startReclame')N.laden=o.laden;if(m==='startReclame')return{test:N.test,privacyKnop:true};
    if(m==='beloning'){if(N.film==='fout')throw Error('x');return{verdiend:N.film==='ja'}}
    if(m==='producten')return{producten:o.ids.map((id,i)=>({id,prijs:'€ '+(i+1)}))};if(m==='bezit')return{ids:N.ids||[]};if(m==='herstel')return{ids:N.ids=N.oudeAankoop||[]};if(m==='openstaand')return{aankopen:N.open};
    if(m==='koop'){const a={transactie:'22',product:o.id};N.open.push(a);return{status:'gekocht',...a}}if(m==='afronden'){N.bijAfronden=N.json;for(const a of N.open)if(a.transactie===o.transactie&&a.product.endsWith('zonderreclame'))N.ids=[a.product];N.open=N.open.filter(a=>a.transactie!==o.transactie)}}}});
  if(begin){await p.addInitScript({content:require('fs').readFileSync(path.join(__dirname,'../www/opslag.js'),'utf8').replace('const Opslag=','var Opslag0=').replace(/if\(typeof module.*/,'')+';N.json=('+begin.toString().replaceAll('Opslag.','Opslag0.')+')()'})}
  await p.goto('file://'+path.join(__dirname,'../www/index.html'));await p.waitForFunction(()=>self.slokop);return{p,fout,c}};
 // in de app
 {const{p,fout,c}=await nieuw('nl-NL',true),m=()=>p.evaluate(()=>slokop.s.munten),wacht=f=>p.waitForFunction(f);
  await wacht(()=>!N.open.length);A.equal(await m(),507,'openstaande aankoop bijgeschreven bij opgeslagen munten');A.equal(await p.evaluate(()=>Opslag.lees(JSON.parse(N.bijAfronden)).munten),507,'eerst bewaard, dan afgerond');
  await p.evaluate(()=>slokop.ontvang([{transactie:'11',product:'com.pvd.globble.munten.klein'}]));A.equal(await m(),507,'zelfde aankoop telt niet dubbel');
  A(await p.isHidden('#testrij'),'geen testmodus met echte reclame');A(await p.isVisible('#keuze'));
  await p.click('#winkel');A.equal(await p.locator('#s-p button').count(),3);A((await p.textContent('#s-a')).startsWith('Filmpje'));
  await p.locator('#s-p button').nth(1).click();await wacht(()=>slokop.s.munten===2007);await wacht(()=>!N.open.length);
  await p.click('#s-a');await wacht(()=>slokop.s.munten===2047);A(await p.isHidden('#ad'));
  for(const f of['nee','fout']){await p.evaluate(f=>N.film=f,f);await p.click('#s-a');await p.waitForTimeout(150);A.equal(await m(),2047,'geen beloning: '+f)}
  // cadeau: mislukt filmpje kost je het cadeau niet, dubbel werkt één keer
  await p.click('#s-x');await p.click('#cadeau');A((await p.textContent('#g-a')).includes('filmpje'));await p.click('#g-a');await p.waitForTimeout(150);A.equal(await m(),2047);await p.evaluate(()=>N.film='ja');await p.click('#g-a');await wacht(()=>slokop.s.munten===2087);A(await p.isHidden('#cadeau'));
  // gratis power-up: niet zomaar, wel na een mislukte poging
  await p.click('[data-i="0"]');A(await p.isHidden('#p-a'));await p.evaluate(()=>{slokop.begin();slokop.zet(.01);slokop.step(.02,0,0)});await p.click('#lose [data-opnieuw]');await p.click('#p-a');await p.waitForFunction(()=>document.querySelector('#p-k [data-k=extra]').ariaPressed==='true');A(await p.isHidden('#p-a'));
  await p.click('#p-go');A((await p.evaluate(()=>slokop.s.left))>60);await p.click('#pau');await p.click('#paused [data-kaart]');A.equal(await p.evaluate(()=>Opslag.lees(JSON.parse(N.json)).kracht.extra),2,'eigen voorraad blijft gelijk');
  // zonder reclame: eerst niets te herstellen, dan kopen; daarna geen filmpjes meer, met een daglimiet op gratis munten
  A.equal(await p.evaluate(()=>N.laden),true);await p.click('#winkel');await p.click('#s-h');await p.waitForTimeout(100);A(await p.isVisible('#s-z'));A.equal(await p.textContent('#s-zp'),'€ 4');
  await p.click('#s-z');await wacht(()=>App.zonder&&!N.open.length);A(await p.isHidden('#s-z'));A(await p.isHidden('#s-h'));A(await p.isVisible('#s-zj'));const w0=await m(),f0=await p.evaluate(()=>N.log.filter(x=>x==='beloning').length);await p.evaluate(()=>N.film='fout');
  for(let i=0;i<5;i++)await p.click('#s-a');A.equal(await m(),w0+200);A(await p.isDisabled('#s-a'));A.equal(await p.evaluate(()=>N.log.filter(x=>x==='beloning').length),f0,'geen filmpje na aankoop');
  await p.evaluate(()=>{N.ids=[];dispatchEvent(new Event('globbleAankoop'))});await wacht(()=>!App.zonder);A(await p.isVisible('#s-z'),'terugbetaald: weer uit');await p.evaluate(()=>N.oudeAankoop=[App.ZONDER]);A(await p.isDisabled('#s-v'));await p.click('#s-h');await wacht(()=>App.zonder);await p.click('#s-x');
  // iCloud: wat een ander toestel deed komt erbij, en onze stand gaat ernaartoe
  await wacht(()=>N.cloud);await p.evaluate(()=>{const ander=Opslag.lees(null,'ipad');Opslag.boek(ander,'munten',30);ander.ster['Nederland-1']=3;ander.betaald['11']=500;const S=Opslag.lees(JSON.parse(N.cloud),'x');N.cloud=Opslag.cloud(Opslag.voegToe(ander,S));dispatchEvent(new Event('globbleCloud'))});
  await wacht(()=>slokop.s.munten===2317);A.equal(await p.locator('.knoop:not([disabled])').count(),2,'ster van ander toestel opent level 2');A.equal(await p.evaluate(()=>Opslag.lees(JSON.parse(N.json)).munten),2317);
  A.deepEqual(fout,[]);await c.close()}
 // vrijspelen met munten; een teruggave bij Apple verandert daar niets aan
 {const{p,fout,c}=await nieuw('nl-NL',true,()=>{const S=Opslag.lees(null,'iphone');Opslag.boek(S,'munten',10400);return JSON.stringify(S)});await p.waitForFunction(()=>slokop.s.munten===11000);await p.click('#winkel');await p.click('#s-v');A.equal(await p.evaluate(()=>slokop.s.munten),1000);A(await p.isVisible('#s-zj'));A(await p.isHidden('#s-v'));
  // skins: ontgrendelen, dragen en te duur
  await p.click('#s-x');await p.click('#stijl');A.equal(await p.locator('#k-l button').count(),21);A.equal(await p.evaluate(()=>new Set([...document.querySelectorAll('#k-l img')].map(i=>i.src)).size),21,'elke skin heeft een eigen plaatje');A(await p.isDisabled('#k-go'));await p.click('[data-id=draak]');A(await p.isDisabled('#k-go'));A((await p.textContent('#k-go')).includes('2500'));await p.click('[data-id=haai]');await p.click('#k-go');A.equal(await p.evaluate(()=>slokop.s.munten),0);A.equal(await p.evaluate(()=>JSON.parse(N.json).skin),'haai');await p.click('[data-id=klassiek]');await p.click('#k-go');await p.click('[data-id=haai]');A.equal(await p.textContent('#k-go'),'Gebruiken');await p.click('#k-go');await p.click('#k-x');
  await p.evaluate(()=>dispatchEvent(new Event('globbleAankoop')));await p.waitForTimeout(150);A.equal(await p.evaluate(()=>App.zonder),true);A.deepEqual(fout,[]);await c.close()}
 // Engels: elke tekst vertaald
 {const{p,fout,c}=await nieuw('en-US');A.equal(await p.textContent('#landen h2'),'Netherlands');
  const mist=await p.evaluate(()=>{for(const l of LANDEN){t(l.naam);for(const k of['a','b','c','mid','bus','groot','top','eend','paal','bak','lamp','bank','boom','auto','kraam','boot','huis'])slokop.naam(l,k)}document.getElementById('winkel').click();document.getElementById('s-x').click();document.getElementById('cadeau').click();document.getElementById('g-p').click();document.getElementById('stijl').click();document.getElementById('k-x').click();slokop.pre(0);slokop.begin();return[...(self.ONVERTAALD||[])]});A.deepEqual(mist,[]);
  const bron=['spel.js','index.html'].map(f=>require('fs').readFileSync(path.join(__dirname,'../www',f),'utf8')).join('\n'),EN=await p.evaluate(()=>EN);for(const x of bron.matchAll(/\bt\('([^']+)'/g))A(EN[x[1]],'vertaling mist: '+x[1]);
  A.deepEqual(fout,[]);await c.close()}
 console.log('app ok')}finally{await b.close()}})();
