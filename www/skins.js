// Skins voor het gat: een 3D-rand op een cirkel met straal 1 en de kleuren van de wand (boven, onder).
// [sleutel, naam, prijs, wandkleuren, draaisnelheid, rand]. De sleutel staat in bewaarde voortgang: nooit veranderen.
// Een rand mag niet verder naar binnen dan 0,95, anders verbergt hij wat erin valt.
const SKINS=(()=>{if(!self.THREE)return[];
const T=THREE,PI=Math.PI,mk=Vorm.mk,rij=(n,f)=>Array.from({length:n},(_,i)=>f(i,i/n)).flat();
const om=(parts,a)=>[parts].flat().map(p=>(p.g.rotateY(a),p)),rond=(n,f,o=0)=>rij(n,(i,q)=>om(f(i,q),q*PI*2+o));
const vlak=(c,r1,r2,van=0,deel=1,y=0)=>mk(new T.RingGeometry(r1,r2,Math.max(3,Math.round(64*deel)),1,van*PI*2,deel*PI*2),c,0,y,0,-PI/2);
const buis=(c,r=1.08,d=.1,van=0,deel=1)=>mk(new T.TorusGeometry(r,d,8,Math.max(3,Math.round(56*deel)),deel*PI*2),c,0,0,0,-PI/2,0,van*PI*2);
const bol=(r,c,x,y,z,s=[1,1,1])=>mk(new T.IcosahedronGeometry(r,1).scale(...s),c,x,y,z),kegel=(r,h,c,x,y,z,rx=0,rz=0,n=6)=>mk(new T.ConeGeometry(r,h,n),c,x,y,z,rx,0,rz),blok=(w,h,d,c,x,y,z,...r)=>mk(new T.BoxGeometry(w,h,d),c,x,y,z,...r),schijf=(r,h,c,x,y,z,...e)=>mk(new T.CylinderGeometry(r,r,h,10),c,x,y,z,...e);
const strepen=(n,kl,r,d)=>rij(n,(i,q)=>buis(kl[i%kl.length],r,d,q,1/n)),W='#fffaf0',Z='#1d1f26';
const ogen=(x,z,r,wit,pupil)=>[-x,x].flatMap(s=>[bol(r,wit,s,r*.9,z),bol(r*.55,pupil,s,r*1.15,z+r*.62)]);
return[
['klassiek','Klassiek',0,['#8a5a3c','#120b1f'],0,()=>[vlak('#ff6a13',.97,1.09)]],
['delfts','Delfts blauw',100,['#dfe8f7','#17357a'],0,()=>[vlak(W,.97,1.24),vlak('#1f4fa8',.97,1.02,0,1,.01),vlak('#1f4fa8',1.19,1.24,0,1,.01),...rond(12,()=>[schijf(.055,.03,'#1f4fa8',1.105,.02,0),...[-1,1].map(s=>blok(.035,.03,.1,'#4d7fd0',1.105,.015,s*.13))])]],
['kaas','Kaas',150,['#ffd95e','#a86a00'],0,()=>[buis('#f6bd2e',1.1,.13),buis('#d8352a',1.24,.045),...rond(11,i=>bol(.05+.015*(i%3),'#c98a10',1.08+.05*(i%2),.105,0,[1,.35,1]))]],
['band','Fietsband',200,['#8b929c','#1a1c22'],.5,()=>[buis(Z,1.1,.11),buis('#c9ced6',.985,.03),...rond(28,()=>blok(.1,.05,.07,'#3a3e48',1.12,.1,0)),...om(blok(.12,.09,.18,'#ffb400',1.02,.04,0),.6)]],
['zuurstok','Zuurstok',250,['#ffe3e3','#8f1420'],.25,()=>strepen(16,['#e02435',W],1.08,.11)],
['donut','Donut',300,['#e7a45a','#5a2f14'],0,()=>[buis('#d9953f',1.13,.17),mk(new T.TorusGeometry(1.13,.165,8,56),'#ff8fc0',0,.045,0,-PI/2),...rond(26,i=>blok(.09,.03,.03,['#fff36b','#5fd0ff',W,'#8b5cf0'][i%4],1.1+.09*((i*7%5)/4-.5),.212,0,0,i*1.3))]],
['boei','Reddingsboei',350,['#9fdcf0','#0e4a6e'],0,()=>[...strepen(8,['#ff5a1f','#ff5a1f'],1.1,.13),...rij(4,(i,q)=>buis(W,1.1,.14,q+.09,.07)),...rij(4,(i,q)=>buis('#e8dcc0',1.27,.025,q+.16,.18))]],
['bloem','Bloem',400,['#ffe27a','#8a4a00'],0,()=>[...rond(12,i=>bol(.22,i%2?'#ff7eb3':'#ff9fc8',1.24,.02,0,[1.15,.28,.85])),buis('#ffd034',1.02,.055)]],
['pizza','Pizza',450,['#ffcf55','#8f2a10'],0,()=>[vlak('#ffcf55',.97,1.22,0,1,.03),buis('#c98338',1.27,.085),...rond(9,()=>schijf(.075,.04,'#c9302c',1.1,.05,0)),...rond(9,()=>blok(.07,.03,.04,'#4b9a43',1.13,.05,0,0,.6),.35),...rond(6,()=>bol(.035,Z,1.05,.06,0),.2)]],
['voetbal','Voetbal',500,['#f4f1ea','#2d3a2f'],.6,()=>[buis(W,1.1,.13),...rond(10,()=>schijf(.085,.04,Z,1.09,.12,0)),...rond(10,()=>schijf(.06,.04,Z,1.2,.06,0,0,0,-1),PI/10)]],
['kikker','Kikker',600,['#ff8f9f','#7a1230'],0,()=>[buis('#5cbf4a',1.1,.13),...rond(7,()=>bol(.05,'#3f9636',1.12,.1,0,[1,.5,1]),.2),bol(.23,'#5cbf4a',-.5,.06,-1.05),bol(.23,'#5cbf4a',.5,.06,-1.05),...[-.5,.5].flatMap(x=>[bol(.17,W,x,.2,-1),bol(.095,Z,x,.26,-.89)])]],
['kat','Kat',700,['#ffb3a0','#6b1f2a'],0,()=>[buis('#f0923c',1.1,.13),...rij(5,(i,q)=>buis('#c9661c',1.1,.135,q*.4+.06,.035)),...[-1,1].flatMap(s=>[kegel(.24,.44,'#f0923c',s*.68,.2,-1,-.15,-s*.3,4),kegel(.14,.3,'#ffb3c0',s*.67,.2,-.93,-.15,-s*.3,4),...[-.16,0,.16].map(d=>blok(.42,.025,.025,W,s*1.38,.08,.25+d,0,s*d*1.2))])]],
['ijs','IJskristal',800,['#e4fbff','#1f6fa8'],0,()=>[buis('#bfeeff',1.07,.075),...rond(20,i=>kegel(.075+.03*(i%2),.24+.16*(i*3%4)/3,i%3?'#8fdcff':W,1.16,.12,0,0,-.35,5))]],
['lava','Lava',900,['#ffb52e','#a81400'],0,()=>[vlak('#ff5a14',.96,1.2,0,1,.01),...rond(18,i=>mk(new T.DodecahedronGeometry(.11+.035*(i*5%3)),i%3?'#3a2a2e':'#54393a',1.17+.03*(i%2),.03,0,i,i*2,0)),...rond(6,()=>bol(.045,'#ffd34d',1.05,.06,0),.3)]],
['haai','Haai',1000,['#e85a6a','#5a0f1f'],0,()=>[buis('#7f93a8',1.14,.13),...rond(22,()=>kegel(.075,.22,W,1.03,.13,0,0,.35,4)),kegel(.3,.62,'#6b8096',0,.25,-1.22,-.35,0,4),...ogen(.55,-1.05,.1,W,Z)]],
['regenboog','Regenboog',1250,['#fff6d0','#6a3fc0'],0,()=>['#8b4fe0','#2f74e0','#28b5c0','#4cbf4a','#ffd034','#ff8a1f','#e8352e'].map((c,i)=>vlak(c,.97+i*.05,1.02+i*.05,0,1,.002*i)).concat([-1.2,1.2].flatMap(x=>[[0,0],[.12,.05],[-.12,.04]].map(([d,h])=>bol(.13,W,x+d,.08+h,.42))))],
['robot','Robot',1500,['#7fe8ff','#0f2230'],0,()=>[buis('#8d9aa8',1.1,.12),...rond(8,()=>[blok(.2,.12,.2,'#5d6a78',1.12,.07,0),schijf(.05,.05,'#e4ebf2',1.12,.14,0)]),...rond(8,i=>bol(.05,i%2?'#ff4d4d':'#4dffb0',1.08,.12,0),PI/8),...[-.45,.45].flatMap(x=>[schijf(.02,.42,'#5d6a78',x,.24,-1.14),bol(.06,'#ff4d4d',x,.47,-1.14)])]],
['ruimte','Ruimte',2000,['#7a4fe0','#07051a'],.35,()=>[vlak('#2a1a66',.96,1.3),vlak('#5a35c0',.96,1.03,0,1,.01),...rond(24,i=>bol(.018+.012*(i%3),i%4?W:'#ffd34d',1.08+.17*((i*7%10)/10),.03,0)),bol(.12,'#ff8a4d',1.16,.12,0),mk(new T.TorusGeometry(.18,.02,4,16),'#ffe0a0',1.16,.12,0,1.2),...om(bol(.09,'#4dc8ff',1.16,.1,0),2.2),...om(bol(.07,'#ff6fa5',1.16,.09,0),4.1)]],
['kroon','Koningskroon',2500,['#c9302c','#4a0a18'],0,()=>[buis('#ffc21f',1.09,.09),buis('#fff3d8',1.19,.07),...rond(10,i=>[kegel(.12,.42,'#ffc21f',1.1,.24,0,0,-.18,4),bol(.055,['#e8352e','#2f74e0','#4cbf4a'][i%3],1.145,.46,0)]),...rond(10,i=>bol(.045,i%2?'#e8352e':'#2f74e0',1.03,.09,0),PI/10)]],
['draak','Draak',3500,['#ff9a2e','#5a0a00'],0,()=>[buis('#1f8f5f',1.12,.14),...rond(20,i=>kegel(.08,.2+.08*(i%2),'#e8a52e',1.2,.14,0,0,-.6,4)),...rond(14,()=>kegel(.05,.16,W,1.02,.13,0,0,.3,4)),...[-1,1].flatMap(s=>[kegel(.1,.6,'#f3e2b8',s*.42,.3,-1.22,-.5,-s*.35,6)]),...ogen(.4,-1.03,.12,'#ffd34d','#7a0a00')]],
['wereld','Wereldreiziger',5000,['#5fc4f0','#0b2a5a'],.12,()=>{const klein=(naam,h,a)=>{const g=Vorm.merge(Vorm.top[naam]());g.computeBoundingBox();const z=h/g.boundingBox.max.y;return Vorm.top[naam]().map(p=>(p.g.scale(z,z,z),p.g.translate(1.13,.11,0),p.g.rotateY(a),p))};
 return[buis('#2f8fd0',1.13,.14),...rond(9,i=>bol(.13,i%3?'#5cbf4a':'#e6c878',1.13+.04*(i%2),.075,0,[.9,.55,1.5])),...[['eiffel',.62],['bigben',.55],['pisa',.45],['vrijheid',.55],['taj',.34],['dom',.58]].flatMap(([n,h],i)=>klein(n,h,i*PI/3+.3))]}]
].map(([id,naam,prijs,wand,draai,rand])=>({id,naam,prijs,wand,draai,rand}))})();
// Landskins: niet te koop, je krijgt ze voor 30 sterren in dat land. Rand in de kleuren van het land, met zijn voorwerpen en bouwwerk.
const LANDSKINS=!self.THREE?[]:LANDEN.map((l,ci)=>({id:'land-'+l.naam,naam:l.naam,land:ci,prijs:0,draai:0,wand:[l.bg,'#'+new THREE.Color(l.bg).multiplyScalar(.28).getHexString()],rand(){
 const T=THREE,PI=Math.PI,uit=[],zet=(delen,maat,hoog,hoek,r)=>{const g=Vorm.merge(delen);g.computeBoundingBox();const b=g.boundingBox,z=hoog?maat/b.max.y:maat/Math.max(b.max.x-b.min.x,b.max.z-b.min.z,b.max.y);g.dispose();for(const p of delen){p.g.scale(z,z,z);p.g.translate(Math.cos(hoek)*r,.09,Math.sin(hoek)*r);uit.push(p)}};
 const kl=[...new Set(l.rand)].slice(0,4);for(let i=0;i<24;i++)uit.push(Vorm.mk(new T.TorusGeometry(1.12,.13,8,3,PI/12),kl[i%kl.length],0,0,0,-PI/2,0,i*PI/12));
 for(let i=0;i<9;i++){const[m,,,c]=l.klein[i%3];zet(Vorm.klein[m](c?c[i%c.length]:0),.27,false,-PI/2+(i+1)*PI*2/10,1.13)}
 zet(Vorm.top[l.top[0]](),.62,true,-PI/2,1.17);return uit}}));

// Slokeffecten: wat er opspringt als je iets opslokt. [sleutel, naam, prijs, kleuren, vorm, zwaartekracht, spreiding, draaien, levensduur]
const EFFECTEN=!self.THREE?[]:(()=>{const T=THREE,plat=p=>new T.ShapeGeometry(new T.Shape(p.map(q=>new T.Vector2(...q)))),V={
 snipper:()=>new T.PlaneGeometry(.9,.5),bel:()=>new T.RingGeometry(.36,.5,18),
 hart:()=>{const s=new T.Shape;s.moveTo(0,-.5);s.bezierCurveTo(-.9,.05,-.5,.65,0,.25);s.bezierCurveTo(.5,.65,.9,.05,0,-.5);return new T.ShapeGeometry(s,8)},
 ster:()=>plat(Array.from({length:10},(_,i)=>{const r=i%2?.23:.55,a=i*Math.PI/5+Math.PI/2;return[Math.cos(a)*r,Math.sin(a)*r]})),
 blad:()=>{const s=new T.Shape;s.moveTo(0,-.55);s.quadraticCurveTo(-.55,.1,0,.55);s.quadraticCurveTo(.55,.1,0,-.55);return new T.ShapeGeometry(s,6)},
 vlok:()=>Vorm.merge([0,1,2].map(i=>Vorm.mk(new T.PlaneGeometry(1,.13),'#ffffff',0,0,0,0,0,i*Math.PI/3))),
 vonk:()=>plat([[0,-.6],[.12,0],[0,.6],[-.12,0]]),
 noot:()=>Vorm.merge([Vorm.mk(new T.CircleGeometry(.22,10),'#ffffff',-.15,-.35,0),Vorm.mk(new T.PlaneGeometry(.09,.9),'#ffffff',.03,.08,0),Vorm.mk(new T.PlaneGeometry(.36,.16),'#ffffff',.18,.46,0,0,0,-.35)])};
 return[['geen','Geen',0,[],'bel',0,0,0,0],['confetti','Confetti',150,['#e8352e','#ffd034','#2f74e0','#4cbf4a','#ff7eb3'],'snipper',7,1.1,9,1],['bubbels','Bubbels',250,['#ffffff','#bff0ff','#7fd4ff'],'bel',-1.2,.7,0,1.2],['hartjes','Hartjes',350,['#ff4d79','#ff8fb0','#e0244f'],'hart',-.4,.8,.8,1.1],['sterren','Sterretjes',450,['#ffd034','#fff1a8','#ff9f1c'],'ster',4,1.1,4,1],
 ['blaadjes','Bloesem',600,['#ffc6da','#ff9fc0','#ffffff'],'blad',1.2,1,3,1.4],['sneeuw','Sneeuw',750,['#ffffff','#d8f3ff','#a9dcff'],'vlok',1,1,1.5,1.4],['vonken','Vonken',900,['#ffb52e','#ff5a14','#fff1a8'],'vonk',9,1.7,14,.7],['muziek','Muzieknoten',1200,['#17357a','#8b4fe0','#e8352e'],'noot',-.8,.8,.6,1.2]
 ].map(([id,naam,prijs,kleur,vorm,val,spreid,tol,leef])=>({id:'fx-'+id,naam,prijs,kleur,vorm:V[vorm],val,spreid,tol,leef}))})();

// Alleen in het startpakket, dus alleen in de app
if(self.THREE&&App.native)SKINS.push({id:'diamant',naam:'Diamant',prijs:0,pakket:true,draai:.2,wand:['#d9fbff','#4a2fb0'],rand(){const T=THREE,PI=Math.PI,uit=[Vorm.mk(new T.TorusGeometry(1.08,.075,8,56),'#ffc21f',0,0,0,-PI/2)];
 for(let i=0;i<14;i++){const a=i*PI/7,g=Math.cos(a)*1.12,h=Math.sin(a)*1.12,z=i%2?.1:.15,k=['#bff6ff','#ffffff','#8fe0ff'][i%3];uit.push(Vorm.mk(new T.CylinderGeometry(z*.55,z,z*.5,6),k,g,.07+z*1.35,h),Vorm.mk(new T.ConeGeometry(z,z*1.2,6),'#7fd4f5',g,.07+z*.5,h,PI))}return uit}});
