// Grand Tour en Zen: vrijspelen, tijd erbij, sterren, munten, en niets aan de tien gewone levels veranderd.
const {chromium}=require('playwright'),path=require('path'),A=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
const open=async ster=>{const p=await b.newPage({viewport:{width:390,height:844},locale:'nl-NL'}),fout=[];p.setDefaultTimeout(20000);p.on('pageerror',e=>fout.push(e.message));await p.addInitScript(s=>{self.requestAnimationFrame=()=>0;if(!localStorage.getItem('slokop.save'))localStorage.setItem('slokop.save',JSON.stringify({v:2,ster:s}))},ster);await p.goto('file://'+path.join(__dirname,'../www/index.html'));await p.waitForFunction(()=>self.slokop);p.fout=fout;return p};
const tot=n=>Object.fromEntries(Array.from({length:n},(_,i)=>['Nederland-'+(i+1),3])),vrij=p=>p.evaluate(()=>[...document.querySelectorAll('.bonus button')].filter(x=>!x.disabled).map(x=>+x.dataset.i));
{const p=await open(tot(4));A.equal(await p.locator('.bonus button').count(),38);A.deepEqual(await vrij(p),[]);await p.evaluate(()=>slokop.pre(190));A.equal(await p.evaluate(()=>slokop.s.mode),'kaart','dichte tour start niet');A.deepEqual(p.fout,[]);await p.close()}
{const p=await open(tot(5));A.deepEqual(await vrij(p),[209]);await p.close()}
{const p=await open(tot(10));A.deepEqual(await vrij(p),[190,209]);
 // tour: tijd erbij bij maat 3, en met 'groter beginnen' niet overgeslagen
 await p.click('[data-i="190"]');const r=await p.evaluate(()=>{const g=slokop,L=g.lev;document.getElementById('p-go').click();const a=g.s.left;g.groei(1.25);return{a,start:L.start,erbij:L.erbij,tijd:L.tijd}});A.equal(r.a,r.start);A.equal(r.start+Object.values(r.erbij).reduce((x,y)=>x+y,0),r.tijd);
 await p.evaluate(()=>slokop.pre(190));await p.click('#p-k [data-k=groter]');await p.click('#p-go');A.equal(await p.evaluate(()=>slokop.s.left),r.start+r.erbij[2]);A.equal(await p.evaluate(()=>slokop.s.lvl),2);
 // winnen: dubbele munten, eigen vakje, geen volgende knop
 const m0=await p.evaluate(()=>slokop.s.munten);await p.evaluate(()=>{const g=slokop;g.groei(10.6);g.zet(g.lev.tijd*.5);for(let i=0;i<200;i++)g.step(1/40,0,0);const o=g.objs.find(o=>o.k==='top');g.zetGat(o.x,o.z);let n=0;while(g.s.mode==='play'&&n++<2000)g.step(1/40,0,0)});
 A.equal(await p.evaluate(()=>slokop.s.mode),'win');A.equal(await p.evaluate(()=>slokop.s.munten),m0+130);A(await p.isHidden('#w-n'));const s=await p.evaluate(()=>JSON.parse(localStorage.getItem('slokop.save')).ster);A.equal(s['Nederland-tour'],3);A.equal(Object.keys(s).length,11);
 await p.click('#win [data-kaart]');A.equal(await p.locator('[data-i="190"] .v').count(),3);A((await p.textContent('#speel')).includes('1'));
 // zen: geen klok, munten één keer, stoppen kost niets
 await p.click('[data-i="209"]');A(await p.isHidden('#p-a'));A.equal(await p.locator('#p-k button').count(),0);await p.click('#p-go');A(await p.isHidden('#k-stop'));
 const eet=deel=>p.evaluate(deel=>{const g=slokop;g.groei(10.6);for(let i=0;i<200;i++)g.step(1/40,0,0);const o=g.objs;let n=0;while(o.filter(x=>x.s).length<o.length*deel&&n++<4000){const x=o.find(x=>!x.s);g.zetGat(x.x,x.z);g.step(1/40,0,0)}return{m:g.s.munten,mode:g.s.mode,z:JSON.parse(localStorage.getItem('slokop.save')).ster['Nederland-zen']}},deel);
 const m1=await p.evaluate(()=>slokop.s.munten);A.deepEqual(await eet(.6),{m:m1+20,mode:'play',z:1});await p.evaluate(()=>slokop.kaart());A((await p.textContent('[data-i="209"]')).includes('50% leeg'));
 await p.click('[data-i="209"]');await p.click('#p-go');A.equal((await eet(.6)).m,m1+20,'tweede keer geen munten');await eet(1);await p.evaluate(()=>{let n=0;while(slokop.s.mode==='play'&&n++<4000)slokop.step(1/40,0,0)});A.equal(await p.evaluate(()=>slokop.s.mode),'win');A.equal(await p.evaluate(()=>slokop.s.munten),m1+60);A((await p.textContent('#w-t')).includes('helemaal leeg'));A(await p.isHidden('#w-a'));
 // daarna gewoon weer een gewoon level, met klok
 await p.evaluate(()=>{slokop.pre(9);slokop.begin()});A(await p.isVisible('#k-stop'));A.match(await p.textContent('#time'),/^\d:\d\d$/);A.equal(await p.evaluate(()=>slokop.s.left===slokop.lev.tijd),true);A.deepEqual(p.fout,[]);await p.close()}
console.log('extra ok')}finally{await b.close()}})().catch(e=>{console.error(e.message.slice(0,900));process.exit(1)});
