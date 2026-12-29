// Maakt de App Store-screenshots uit het spel zelf. Gebruik: node test/screenshots.js <nl|en> <iphone|ipad>
const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),[taal,app]=process.argv.slice(2);
const maat={iphone:{width:440,height:956,s:3},ipad:{width:1032,height:1376,s:2}}[app],map=path.join(__dirname,'../AppStore/screenshots',taal==='nl'?'nl-NL':'en-US');fs.mkdirSync(map,{recursive:true});
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const c=await b.newContext({viewport:{width:maat.width,height:maat.height},deviceScaleFactor:maat.s,locale:taal==='nl'?'nl-NL':'en-US'}),p=await c.newPage();p.setDefaultTimeout(90000);
await p.addInitScript(()=>{const raf=self.requestAnimationFrame.bind(self);self.requestAnimationFrame=f=>self.STIL?0:raf(f);const ster={};for(const[l,n]of[['Nederland',10],['België',10],['Frankrijk',4]])for(let i=1;i<=n;i++)ster[l+'-'+i]=i%4?3:2;if(!localStorage.getItem('slokop.save'))localStorage.setItem('slokop.save',JSON.stringify({munten:480,kracht:{},ster}))});
await p.goto('file://'+path.join(__dirname,'../www/index.html'));await p.waitForFunction(()=>self.slokop);
const foto=n=>p.screenshot({path:path.join(map,`${app}-${n}.png`)});
await p.waitForFunction(()=>[0,1,2,3].every(i=>document.querySelector(`[data-c="${i}"]`).src));await p.evaluate(()=>{document.getElementById('voet').hidden=true;const k=document.getElementById('kaart');k.scrollTop=document.querySelectorAll('#landen section')[2].offsetTop-54});await foto('2-kaart');
await p.evaluate(()=>{self.STIL=true;document.getElementById('test').click()});
// land, level, startmaat, hoeveel seconden de automatische speler vooraf speelt
for(const[n,i,sec]of[['1-stad',9,26],['3-egypte',109,9],['4-japan',145,14]]){await p.evaluate(([i,sec])=>{const g=slokop;g.pre(i);g.begin();let ix=0,iz=0;for(let q=0;q<sec*40&&!g.s.einde;q++){if(q%8===0){const s=g.s;let bv=0,o1;for(const o of g.objs)if(!o.s&&o.k!=='top'&&o.t.need<=s.R){const d=Math.hypot(o.x-s.hx,o.z-s.hz),v=(o.t.pts||1)/(d+2+s.R);if(v>bv){bv=v;o1=o}}if(o1){const d=Math.hypot(o1.x-s.hx,o1.z-s.hz)||1;ix=(o1.x-s.hx)/d;iz=(o1.z-s.hz)/d}}g.step(1/40,ix,iz)}
 document.getElementById('say').classList.remove('on');for(let q=0;q<4;q++)g.draw(3);document.getElementById('say').classList.remove('on')},[i,sec]);await p.waitForTimeout(400);await foto(n)}
if(app==='iphone'&&taal==='en'){await p.evaluate(()=>{slokop.kaart();document.getElementById('winkel').click();document.getElementById('s-p').innerHTML=[[500,'€ 1,99'],[1500,'€ 4,99'],[4000,'€ 9,99']].map(([n,e])=>`<button><span><i class="munt"></i>${n}</span><b>${e}</b></button>`).join('');document.getElementById('s-a').textContent=t('Filmpje kijken: 40 munten')});await p.screenshot({path:path.join(__dirname,'../AppStore/iap/winkel.png')})}
await b.close()})();
