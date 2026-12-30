// Levels: tien per land. TIJDEN (tijden.js) bevat hoe lang de automatische speler over elk level doet;
// daaruit volgt de tijdslimiet. Verander je levels of landen, draai dan opnieuw: node test/meet-tijden.js
const PER_LAND=10;
// Elk level begint op maat 1 (s:0). N: stad van N bij N blokken, m: puntenfactor, maat: groeidoel, eet: verzameldoel
const SJABLOON={
 groei1:{s:0,N:3,m:1.2,maat:3},klein:{s:0,N:3,m:1.2,eet:{a:25,b:8}},hapjes:{s:0,N:3,m:1.2,eet:{c:12,paal:20,bak:4}},rijden:{s:0,N:3,m:1.6,eet:{mid:14,lamp:8}},
 groei2:{s:0,N:4,m:1.5,maat:6},verkeer:{s:0,N:4,m:1.9,eet:{auto:9,bank:4}},markt:{s:0,N:4,m:1.9,eet:{kraam:5,c:12}},natuur:{s:0,N:4,m:2,eet:{boom:12,eend:8}},water:{s:0,N:4,m:2.2,eet:{boot:6,lamp:10}},wijk:{s:0,N:5,m:2.3,eet:{huis:15,groot:1}},
 top:{s:0,N:5,m:2.3,eet:{top:1}}};
const VROEG=['klein','hapjes','rijden'],LAAT=['verkeer','natuur','water','markt','wijk'];
const levelInfo=(ci,n)=>{ // n: 1 t/m 10
 const naam=n===1?'groei1':n===10?'top':n<5?VROEG[(n-2+ci)%3]:n===5?'groei2':LAAT[(n-6+ci*2)%5];
 const t=SJABLOON[naam],i=ci*PER_LAND+n-1,extra=1+ci*.025,eet={};
 for(const k in t.eet||{})eet[k]=k==='top'||k==='groot'?1:Math.round(t.eet[k]*extra);
 const bot=(self.TIJDEN||[])[i]||60,ruim=3.2-1.1*Math.min(1,ci/14);
 return{ci,n,i,naam,s:t.s,N:t.N,m:t.m,maat:t.maat,eet,seed:1000+i*77,tijd:Math.max(45,Math.ceil(bot*ruim/5)*5)}};
/* Extra rondes per land, buiten de tien levels om. Grand Tour: van piepklein tot het bouwwerk, elke paar maten komt er tijd bij.
   Zen: dezelfde grote stad zonder klok. TOURTIJDEN (tourtijden.js) zijn de seconden van de automatische speler tot maat 3, 5, 7, 9 en het bouwwerk. */
const TOURMATEN=[2,4,6,8];
const extraInfo=(ci,zen)=>{
 const b=(self.TOURTIJDEN||[])[ci]||[20,45,75,110,150],ruim=2.2-.3*Math.min(1,ci/14),deel=b.map((t,j)=>Math.max(j?20:45,Math.ceil((t-(j?b[j-1]:0))*ruim/5)*5)),i=LANDEN.length*PER_LAND+ci+(zen?LANDEN.length:0);
 const basis={ci,i,s:0,N:6,m:.75,seed:9000+ci*77};
 return zen?{...basis,n:12,naam:'zen',zen:true,eet:{},tijd:Infinity}:{...basis,n:11,naam:'tour',tour:true,eet:{top:1},start:deel[0],erbij:Object.fromEntries(TOURMATEN.map((m,j)=>[m,deel[j+1]])),tijd:deel.reduce((a,x)=>a+x,0)}};
