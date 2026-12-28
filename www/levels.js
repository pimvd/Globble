// Levels: tien per land. TIJDEN (tijden.js) bevat hoe lang de automatische speler over elk level doet;
// daaruit volgt de tijdslimiet. Verander je levels of landen, draai dan opnieuw: node test/meet-tijden.js
const PER_LAND=10;
// s: startmaat, N: stad van N bij N blokken, m: puntenfactor, maat: groeidoel, eet: verzameldoel
const SJABLOON={
 groei1:{s:0,N:3,m:1.2,maat:3},klein:{s:0,N:3,m:1.2,eet:{a:25,b:8}},hapjes:{s:0,N:3,m:1.2,eet:{c:12,paal:20,bak:4}},rijden:{s:1,N:3,m:1.3,eet:{mid:14,lamp:8}},
 groei2:{s:1,N:4,m:1.4,maat:6},verkeer:{s:2,N:4,m:1.5,eet:{auto:9,bank:4}},markt:{s:2,N:4,m:1.5,eet:{kraam:5,c:12}},natuur:{s:3,N:4,m:1.5,eet:{boom:12,eend:8}},water:{s:4,N:4,m:1.5,eet:{boot:6,lamp:10}},wijk:{s:4,N:5,m:1.6,eet:{huis:15,groot:1}},
 top:{s:4,N:5,m:1.8,eet:{top:1}}};
const VROEG=['klein','hapjes','rijden'],LAAT=['verkeer','natuur','water','markt','wijk'];
const levelInfo=(ci,n)=>{ // n: 1 t/m 10
 const naam=n===1?'groei1':n===10?'top':n<5?VROEG[(n-2+ci)%3]:n===5?'groei2':LAAT[(n-6+ci*2)%5];
 const t=SJABLOON[naam],i=ci*PER_LAND+n-1,extra=1+ci*.025,eet={};
 for(const k in t.eet||{})eet[k]=k==='top'||k==='groot'?1:Math.round(t.eet[k]*extra);
 const bot=(self.TIJDEN||[])[i]||60,ruim=3.2-1.1*Math.min(1,ci/14);
 return{ci,n,i,naam,s:t.s,N:t.N,m:t.m,maat:t.maat,eet,seed:1000+i*77,tijd:Math.max(45,Math.ceil(bot*ruim/5)*5)}};
