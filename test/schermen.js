// Loopt alle schermen langs: spelen, winnen, verliezen, power-ups, winkel, testreclame en opslaan. Gebruik: npm test
const {chromium}=require('playwright'),path=require('path');
const open=async(vp,save,f)=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{const p=await b.newPage({viewport:vp}),fout=[];p.setDefaultTimeout(30000);p.on('pageerror',e=>fout.push(e.message));p.on('console',m=>m.type()==='error'&&fout.push(m.text()));
 await p.goto('file://'+path.join(__dirname,'../www/index.html'));await p.waitForFunction(()=>self.slokop);await f(p);A.deepEqual(fout,[])}finally{await b.close()}};
const A=require('assert');
open({width:390,height:844},null,async p=>{ // schermen en regels
const sv=()=>p.evaluate(()=>{const o=Opslag.lees(JSON.parse(localStorage.getItem('slokop.save')));return{munten:o.munten,kracht:o.kracht,ster:o.ster}}),m=()=>p.evaluate(()=>slokop.s.mode);
await p.waitForTimeout(700);
A.equal(await p.locator('.knoop:not([disabled])').count(),1);
{const y=i=>p.evaluate(i=>document.querySelector(`[data-i="${i}"]`).getBoundingClientRect().top,i),[a,b,c]=[await y(0),await y(9),await y(10)];A(a>b&&b>c,'pad loopt omhoog');A(a>60&&a<844,'eerste level in beeld')}
await p.click('[data-i="0"]');await p.waitForTimeout(500);
A.equal(await p.locator('#p-k [data-k=groter]').count(),0);await p.click('#p-k [data-k=extra]');await p.click('#p-go');let s=await p.evaluate(()=>slokop.s);A(s.left>60);A.equal((await sv()).kracht.extra,1);
await p.evaluate(()=>{const g=slokop;let n=0;while(g.s.mode==='play'&&!g.s.einde&&n++<4000){const s=g.s;let b=1e9,t;for(const o of g.objs)if(!o.s&&o.t.need<=s.R){const d=Math.hypot(o.x-s.hx,o.z-s.hz);if(d<b){b=d;t=o}}g.step(1/60,(t.x-s.hx)/b,(t.z-s.hz)/b)}});
A((await p.evaluate(()=>slokop.s.einde))>0);await p.waitForFunction(()=>slokop.s.mode==='win');s=await sv();console.log('na winst',s.munten,s.ster);
await p.click('#w-a');A(await p.isDisabled('#adx'));await p.waitForTimeout(3200);await p.click('#adx');A((await sv()).munten>s.munten);
await p.click('#w-n');A.equal(await m(),'pre');await p.click('#p-go');
const t0=await p.evaluate(()=>slokop.s.left);await p.click('#k-stop');const a=await p.evaluate(()=>slokop.s.left);await p.waitForTimeout(1500);const b=await p.evaluate(()=>slokop.s.left);A.equal(a,b);
await p.click('#k-reus');await p.waitForTimeout(1200);A((await p.evaluate(()=>slokop.s.R))>1);await p.click('#k-magneet');await p.mouse.move(200,600);await p.mouse.down();await p.mouse.move(200,540,{steps:3});await p.waitForTimeout(2500);await p.mouse.up();console.log('magneet',await p.evaluate(()=>slokop.s.tel));
if(await m()==='play'){await p.click('#pau');A.equal(await m(),'pause');await p.click('#paused [data-opnieuw]')}else await p.click('#win [data-opnieuw]');
await p.click('#p-go');await p.evaluate(()=>slokop.zet(.05));await p.waitForTimeout(700);A.equal(await m(),'lose');
const mu=(await sv()).munten;A.equal(await p.textContent('#saldo'),String(mu));A((await p.textContent('#l-m')).includes(mu));await p.click('#l-k');A(await p.isHidden('#saldo'));A.equal(await m(),'play');A.equal((await sv()).munten,mu-30);await p.evaluate(()=>slokop.zet(.05));await p.waitForTimeout(600);A(await p.isHidden('#l-x'));
await p.click('#lose [data-kaart]');A.equal(await p.locator('.knoop:not([disabled])').count(),2);
A.equal(await p.evaluate(()=>getComputedStyle(document.querySelector('.knoop .ster .v path')).stroke),'rgb(168, 106, 0)','sterren op de kaart');
await p.click('#winkel');const q=(await sv()).munten;await p.locator('#s-l button:not([disabled])').first().click();A((await sv()).munten<q);await p.click('#s-x');
await p.reload();await p.waitForFunction(()=>self.slokop);A.equal(await p.locator('.knoop:not([disabled])').count(),2);
await p.evaluate(()=>document.getElementById('test').click());A.equal(await p.locator('.knoop:not([disabled])').count(),190);
A.equal(await p.evaluate(()=>document.documentElement.scrollWidth),390);console.log('alles ok')})
