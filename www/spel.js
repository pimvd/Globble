{
const $=i=>document.getElementById(i),T=self.THREE;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---- Afstelling ---- */
const RAD=[.6,.9,1.25,1.75,2.4,3.2,4.4,6,8,10.6];           // straal van het gat per maat
const COST=[0,24,75,170,330,600,1050,2100,3900,6200];        // punten die bij elke maat horen
const speed=r=>4.6+r*2.1;
// need: hoe groot het gat moet zijn. Modellen worden vanzelf net iets kleiner dan dat geschaald.
const SOORT={a:{need:.3,pts:1},b:{need:.55,pts:2},c:{need:.5,pts:3},eend:{need:.55,pts:2},paal:{need:.35,pts:2},bak:{need:.65,pts:4},lamp:{need:.75,pts:5},bank:{need:1.12,pts:7},mid:{need:1.15,pts:7},
 boom:{need:2,pts:15},auto:{need:2.35,pts:18},kraam:{need:2.4,pts:20},boot:{need:3.1,pts:28},huis:{need:4.3,pts:60},bus:{need:5.2,pts:80},groot:{need:5.5,pts:130},top:{need:10.5,pts:0}};
const NAAM={eend:['eend','eenden'],paal:['paaltje','paaltjes'],bak:['brievenbus','brievenbussen'],lamp:['lantaarnpaal','lantaarnpalen'],bank:['bankje','bankjes'],boom:['boom','bomen'],auto:['auto',"auto's"],kraam:['marktkraam','marktkramen'],boot:['boot','boten'],huis:['huis','huizen']};
const naam=(l,k)=>(k==='top'?[l.top[1],l.top[1]]:'abc'.includes(k)?l.klein['abc'.indexOf(k)].slice(1,3):k==='mid'?l.mid.slice(2):k==='bus'?l.bus.slice(2):k==='groot'?l.groot.slice(2):NAAM[k]).map(w=>t(w));
// power-ups. tik: gebruik je tijdens het spelen, anders vooraf
const KRACHT={groter:{t:'Groter beginnen',u:'Start twee maten groter',p:60,i:'<circle cx="12" cy="12" r="4"/><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4"/>'},
 extra:{t:'20 seconden extra',u:'Meer tijd op de klok',p:50,i:'<circle cx="12" cy="13" r="8.5"/><path d="M12 8.5v9M7.5 13h9M9 1.8h6"/>'},
 stop:{t:'Tijd stopzetten',u:'De klok staat 10 seconden stil',p:40,tik:10,i:'<path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>'},
 magneet:{t:'Magneet',u:'Trekt 10 seconden alles aan wat past',p:40,tik:10,i:'<path d="M5 3v9a7 7 0 0 0 14 0V3h-4.5v9a2.5 2.5 0 0 1-5 0V3zM5 7.5h4.5M14.5 7.5H19"/>'},
 reus:{t:'Reuzengat',u:'10 seconden lang twee maten groter',p:60,tik:10,i:'<path d="M12 21V4M5 10.5L12 3.5l7 7M5 17l7-7 7 7"/>'}};
const icoon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+KRACHT[k].i.replace(/(\.\d)00/g,'$1')+'</svg>';

/* ---- Voortgang (blijft bewaard in deze browser) ---- */
let S,bron=null;try{bron=JSON.parse(localStorage.getItem('slokop.save'))}catch(e){}
S=Opslag.lees(bron);
App.vrij=()=>Opslag.vrij(S);
const bij=(k,n)=>Opslag.boek(S,k,n);
const bewaar=()=>{const j=JSON.stringify(S);try{localStorage.setItem('slokop.save',j)}catch(e){}cloudStuur();return App.bewaar(j)};
/* iCloud: samenvoegen met wat andere toestellen deden, en alleen sturen als er iets nieuws is */
let cloudWas=null,cloudT=0,ververs=()=>{};
const cloudNu=()=>{clearTimeout(cloudT);const j=Opslag.cloud(S);if(cloudWas!==null&&j!==cloudWas){cloudWas=j;App.cloudBewaar(j)}},cloudStuur=()=>{if(!App.native)return;clearTimeout(cloudT);cloudT=setTimeout(cloudNu,2000)};
const cloudHaal=async()=>{if(!App.native)return;const o=await App.cloudLaad();if(o===undefined)return;const voor=Opslag.cloud(S);cloudWas='';if(o){const B=Opslag.lees(o,'cloud');cloudWas=Opslag.cloud(B);Opslag.voegToe(S,B)}
 if(Opslag.cloud(S)!==voor){bewaar();ververs()}cloudStuur()};
addEventListener('globbleCloud',()=>cloudHaal());document.addEventListener('visibilitychange',()=>document.hidden&&App.native&&cloudNu());
const sleutel=i=>i>=TOTAAL?LANDEN[(i-TOTAAL)%LANDEN.length].naam+(i<TOTAAL+LANDEN.length?'-tour':'-zen'):LANDEN[Math.floor(i/PER_LAND)].naam+'-'+(i%PER_LAND+1),ster=i=>S.ster[sleutel(i)]||0;
const TOTAAL=LANDEN.length*PER_LAND,ALLE=TOTAAL+2*LANDEN.length,TOURNA=10,ZENNA=5,open=i=>S.test||i===0||(i>=TOTAAL?ster((i-TOTAAL)%LANDEN.length*PER_LAND+(i<TOTAAL+LANDEN.length?TOURNA:ZENNA)-1)>0:ster(i-1)>0);
const huidig=()=>{for(let i=0;i<TOTAAL;i++)if(!ster(i))return i;return TOTAAL-1};

/* ---- Reclame: in de app een echt beloningsfilmpje (AdMob), op de website een herkenbare test ---- */
const meld=x=>{$('meld').textContent=x;$('meld').classList.add('on');clearTimeout(meld.t);meld.t=setTimeout(()=>$('meld').classList.remove('on'),3500)};
let kijkt=false;
const Reclame={async beloning(klaar){if(kijkt)return;if(App.zonder)return klaar();kijkt=true;
 if(App.native){$('wacht').hidden=false;try{(await App.beloning())?klaar():meld(t('Filmpje niet afgekeken, dus geen beloning.'))}catch(e){meld(t('Er is nu geen filmpje. Probeer het later nog eens.'))}$('wacht').hidden=true;kijkt=false;return}
 let s=3;$('ad').hidden=false;$('adx').disabled=true;$('adx').textContent=t('Nog {0}',s);
 const tel=setInterval(()=>{if(--s>0)$('adx').textContent=t('Nog {0}',s);else{clearInterval(tel);$('adx').disabled=false;$('adx').textContent=t('Sluiten en beloning pakken');$('adx').focus()}},1000);
 $('adx').onclick=()=>{$('ad').hidden=true;kijkt=false;klaar()}}};
/* ---- Gekochte munten: eerst bijschrijven en bewaren, dan pas afronden bij Apple ---- */
const ontvang=async l=>{let n=0;for(const a of l){if(a.product===App.START){App.start=true;Opslag.geefStart(S);n++;await bewaar();await App.afronden(a.transactie);continue}if(a.product===App.ZONDER){App.gekocht=true;n++;await App.afronden(a.transactie);continue}if(!App.PAKKET[a.product])continue;if(!(a.transactie in S.betaald)){S.betaald[a.transactie]=App.PAKKET[a.product];n++}
 await bewaar();await App.afronden(a.transactie)}return n};

const boot=()=>{
const V=T.Vector3;let gl;
try{gl=new T.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'})}catch(e){$('laad').textContent=t('3D werkt niet in deze browser.');return}
const DPR=Math.min(devicePixelRatio||1,2);gl.setPixelRatio(DPR);gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap;
const scene=new T.Scene();scene.background=new T.Color('#7fb560');
const cam=new T.PerspectiveCamera(45,1,1,900);
scene.add(new T.HemisphereLight('#fff6e4','#8aa0c0',.74));
const sun=new T.DirectionalLight('#fff0d2',.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scene.add(sun,sun.target);

/* ---- Shaders: het gat in de grond, en gebouwen die doorkijk geven als ze ervoor staan ---- */
const U={hole:{value:new V(0,0,.6)},eye:{value:new V()}};
const patch=(m,ground)=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;varying float vVrij;uniform vec3 hole;').replace('#include <project_vertex>',`#include <project_vertex>
 vec4 wq=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 wq=instanceMatrix*wq;
 #endif
 vW=(modelMatrix*wq).xyz;
 // wat kantelt of valt blijft gewoon zichtbaar; wat nog te groot is en rechtop voor het gat staat, wordt doorzichtig
 vVrij=0.;
 #ifdef USE_INSTANCING
 vVrij=distance(instanceMatrix[3].xz,hole.xy)<hole.z&&(instanceMatrix[3].y<-.02||length(instanceMatrix[1].xz)>.15*length(instanceMatrix[1].xyz))?1.:0.;
 #endif`);
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;varying float vVrij;uniform vec3 hole;uniform vec3 eye;').replace('void main() {','void main() {\n'+(ground?'if(distance(vW.xz,hole.xy)<hole.z)discard;':
 `vec3 hp=vec3(hole.x,.2,hole.y),ax=hp-eye;float t=dot(vW-eye,ax)/dot(ax,ax);
 if(vVrij<.5&&hole.z<4.3&&t<.985&&vW.y>1.8&&distance(vW,eye+ax*t)<hole.z*1.5+1.&&mod(floor(gl_FragCoord.x*.5)+floor(gl_FragCoord.y*.5),2.)<.5)discard;`))};
 m.customProgramCacheKey=()=>ground?'g':'o';return m};
const matO=patch(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),false),matG=patch(new T.MeshLambertMaterial({vertexColors:true}),true);

/* ---- Modellen per land ---- */
const modellen=l=>{const B=Vorm.straat,M={};
 'abc'.split('').forEach((k,i)=>{const[m,,,c]=l.klein[i];M[k]=(c||[0]).map(q=>()=>Vorm.klein[m](q))});
 M.eend=[()=>Vorm.klein.eend()];M.paal=[()=>B.paal(l.paal)];M.bak=[()=>l.bak[1]?B.bak(...l.bak):B.bakrond(l.bak[0])];M.lamp=[()=>B.lamp(l.lamp)];M.bank=[()=>B.bank(l.bank)];
 M.mid=l.mid[1].map(c=>()=>Vorm.middel[l.mid[0]](c));M.boom=[()=>Vorm.boom[l.boom[0]](l.boom[1])];M.auto=l.auto[1].map(c=>()=>Vorm[l.auto[0]](c));M.kraam=l.kraam.map(c=>()=>B.kraam(c));
 M.boot=l.boot[1].map(c=>()=>B[l.boot[0]](c));M.huis=l.huizen.map(h=>()=>Vorm.huis(...h));M.bus=[()=>Vorm[l.bus[0]](l.bus[1])];M.groot=[()=>Vorm.groot[l.groot[0]](...l.groot[1])];M.top=[()=>Vorm.top[l.top[0]]()];return M};
let cache={},cacheLand=null;
const geo=(l,k,v)=>{const id=k+v;if(cache[id])return cache[id];const g=Vorm.merge(modellen(l)[k][v]()),p=g.attributes.position;let r=0;for(let i=0;i<p.count;i++)r=Math.max(r,Math.hypot(p.getX(i),p.getZ(i)));
 const z=k==='top'?Math.min(1,9.9/r):SOORT[k].need*.96/r;g.scale(z,z,z);g.computeBoundingBox();g.z=z;g.h=g.boundingBox.max.y;
 /* past = hoe groot het gat minstens moet zijn. Ronde dingen: hun hele omvang. Langwerpige dingen (fiets, auto, boot) duiken met één kant omlaag
    naar binnen, dus daar telt hun dikte, met een ondergrens zodat het er geloofwaardig uit blijft zien. */
 const b=g.boundingBox,lx=Math.max(b.max.x,-b.min.x),lz=Math.max(b.max.z,-b.min.z),lang=Math.max(lx,lz),smal=Math.min(lx,lz),n=SOORT[k].need;
 g.lang=lang>1.35*smal&&k!=='huis'&&k!=='top'?lang:0;g.as=lx>=lz?0:1;g.past=g.lang?Math.min(n,Math.max(Math.hypot(smal,g.h/2),n*.68)):n;return cache[id]=g};

/* ---- Een stad bouwen ---- */
let objs=[],bouw=[],sails=null,mills=[],theTop=null,home=[0,0],EDGE=100,land=LANDEN[0],lev=null,avail={};
const bouwStad=L=>{
 land=LANDEN[L.ci];lev=L;for(const m of bouw){scene.remove(m);if(m.isInstancedMesh)m.dispose();else m.geometry.dispose()}bouw=[];sails=null;
 if(cacheLand!==land){for(const k in cache)cache[k].dispose();cache={};cacheLand=land}
 let seed=L.seed;const rnd=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const l=land,N=L.N,P=36,B=26,half=N*18,M=modellen(l);EDGE=half+14;objs=[];
 const flats=[],flat=(w,d,c,x,z,y)=>flats.push(Vorm.mk(new T.PlaneGeometry(w,d),c,x,y*.025,z,-Math.PI/2));
 const put=(k,x,z,r=0,v)=>objs.push({k,t:SOORT[k],v:(v===undefined?Math.floor(rnd()*M[k].length):v)%M[k].length,x0:x,z0:z,r});
 scene.background.set(l.gras);flat(1000,1000,l.gras,0,0,0);
 const q=half+15+35,cnt=Math.ceil((half*2+10)/8.6);
 for(let i=0;i<cnt;i++)for(const s of[-1,1]){const o=(i-(cnt-1)/2)*8.6;flat(6.5,70,l.rand[(i+(s>0?2:0))%6],o,s*q,1);flat(70,6.5,l.rand[(i*5+(s>0?3:0))%6],s*q,o,1)}
 flat(half*2+10,half*2+10,l.stoep,0,0,1);
 const lines=Array.from({length:N+1},(_,i)=>i*P-half),pick=()=>1+Math.floor(rnd()*(N-1));
 const CX=N>3?[lines[pick()]]:[],CZ=[lines[N===3?1:pick()]];if(N===5)CX.push(lines[CX[0]===lines[4]?1:4]);
 for(const z of lines)CZ.includes(z)?flat(half*2+10,6.4,l.wat,0,z,2):flat(half*2+10,6,l.weg,0,z,2);
 for(const x of lines)CX.includes(x)?flat(6.4,half*2+10,l.wat,x,0,3):flat(6,half*2+10,l.weg,x,0,3);
 for(const x of CX)for(const z of lines)CZ.includes(z)?flat(6.4,6.4,l.wat,x,z,4):flat(9,6,l.stoep,x,z,4);
 const mid=Math.floor((N-1)/2),hi=N>>1,rest=[];for(let j=0;j<N;j++)for(let i=0;i<N;i++)if(!(i===mid&&j===mid)&&!(i===hi&&j===N-1))rest.push([i,j]);
 for(let i=rest.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[rest[i],rest[j]]=[rest[j],rest[i]]}
 const vast=N===3?['t','m','H','H','p','H','H']:N===4?['t','m','m','t','p','H','H','H','H','H','H','p','H','H']:['t','m','m','t','p','p','t'];
 const blok=new Map([[mid+','+mid,'D'],[hi+','+(N-1),'h']]);rest.forEach(([i,j],n)=>blok.set(i+','+j,vast[n]||'H'));
 for(const[key,b]of blok){const[i,j]=key.split(',').map(Number),x=i*P-half+18,z=j*P-half+18,hm=b==='h';
  flat(B,B,b==='t'?l.veld:b==='H'?l.tuin:b==='m'||b==='D'?l.plein:l.gras,x,z,2);
  if(b==='H'){for(const s of[-1,1])for(let n=0;n<5;n++)put('huis',x-10.4+n*5.2,z+s*9.4,s>0?0:Math.PI,n*2+i+j*3+(s>0?0:1));
   for(let n=0;n<3;n++)put('boom',x-8+n*8+rnd()*2,z+rnd()*3-1.5,rnd()*6);for(let n=0;n<4;n++)put('c',x-10+rnd()*20,z+4,rnd()*6);put('bank',x+(rnd()-.5)*8,z-4,0)}
  if(b==='t'){for(let r=0;r<9;r++)for(let n=0;n<14;n++){const X=x-11.5+n*1.75,Z=z-11.2+r*2.8;if(Math.hypot(X-x,Z-z)>6)put('a',X,Z,rnd()*6,r)}put('groot',x,z,0)}
  if(b==='p'||hm){flat(3,B,l.stoep,x,z,3);flat(B,3,l.stoep,x,z,3);flat(8,6,l.wat,x+7.5,z-7.5,3);if(hm)home=[x,z];
   for(let n=0;n<5;n++)put('eend',x+4.5+n*1.5,z-9+rnd()*3.5,rnd()*6);for(const[a,c]of[[-10,-10],[-5,-9],[-10,-4],[10,10],[-10,10],[11,3.5]])put('boom',x+a+rnd(),z+c+rnd(),rnd()*6);
   for(const a of[-6,6]){put('bank',x+a,z-2.3,0);put('lamp',x+a*1.5,z+2.2,0)}
   for(let n=0;n<(hm?70:34);n++)put('a',x+(n%2?-6:6)+(rnd()-.5)*7,z+6+(rnd()-.5)*8,rnd()*6);
   for(let n=0;n<(hm?12:5);n++)put('b',x+(rnd()-.5)*20,z+(rnd()-.5)*2.5,rnd()*6);if(hm)for(let n=0;n<6;n++)put('c',x+(rnd()-.5)*2.5,z-11+n*3.5,0)}
  if(b==='m')for(let r=0;r<3;r++)for(let n=0;n<4;n++){put('kraam',x-9+n*6,z-8+r*8,0);for(let u=0;u<2;u++)put('c',x-9.5+n*6+u,z-5.8+r*8,0);put('b',x-6+n*6,z-5+r*8,rnd()*6)}
  if(b==='D'){theTop=null;put('top',x,z,0);for(let n=0;n<8;n++){const a=n*Math.PI/4+.39;put('lamp',x+Math.cos(a)*11.5,z+Math.sin(a)*11.5,0);put('mid',x+Math.cos(a+.39)*11.8,z+Math.sin(a+.39)*11.8,a)}}}
 for(const w of lines)for(let u=0;u<N;u++)for(const across of[0,1]){const canal=(across?CZ:CX).includes(w),c=u*P-half+18,at=(k,al,off,r)=>across?put(k,c+al,w+off,r):put(k,w+off,c+al,r+Math.PI/2);
  for(let n=0;n<5;n++)for(const s of[-1,1])if((n+u)&1||canal)at('paal',-11+n*5.5,s*3.7,0);
  for(const s of[-1,1]){at('lamp',s*8,s*4.2,0);at('mid',s*3-2.3,s*4.2,rnd()*.4);at('mid',s*3+1,s*4.2,rnd()*.4);at('b',-9+rnd()*18,s*4.3,rnd()*6);at('a',-12+rnd()*24,s*4.5,0)}
  at('bak',11.6,4.2,across?0:-Math.PI/2);
  if(canal){at('boot',-6.5,1.2,0);at('boot',6,-1.2,Math.PI);for(let n=0;n<3;n++)at('eend',-1.5+n*1.2,rnd()*2-1,rnd()*6)}
  else if(across&&(u+w/P)%3===0&&w!==half)at('bus',0,0,0);else{at('auto',-6,1.5,0);if(rnd()<.75)at('auto',4+rnd()*4,-1.5,Math.PI)}}
 const ground=new T.Mesh(Vorm.merge(flats),matG);ground.receiveShadow=true;ground.frustumCulled=false;scene.add(ground);bouw.push(ground);
 avail={};const groep={};for(const o of objs){avail[o.k]=(avail[o.k]||0)+1;(groep[o.k+'|'+o.v]=groep[o.k+'|'+o.v]||[]).push(o)}
 for(const g in groep){const[k,v]=g.split('|'),G=geo(l,k,+v),im=new T.InstancedMesh(G,matO,groep[g].length);im.castShadow=im.receiveShadow=true;im.frustumCulled=false;scene.add(im);bouw.push(im);im.lijst=groep[g];for(const o of groep[g]){o.m=im;o.slot=-1;o.h=G.h;o.past=G.past;o.lang=G.lang;o.as=G.as;o.M=new Float32Array(16)}}
 theTop=objs.find(o=>o.k==='top');mills=l.groot[0]==='molen'?objs.filter(o=>o.k==='groot'):[];
 if(mills.length){const w=cache.wiek=cache.wiek||Vorm.merge(Vorm.wiek());sails=new T.InstancedMesh(w,matO,mills.length);sails.castShadow=true;sails.frustumCulled=false;scene.add(sails);bouw.push(sails)}
 // doelen nooit hoger dan wat er in de stad staat
 lev.doel=L.maat?{}:Object.fromEntries(Object.entries(L.eet).map(([k,n])=>[k,Math.min(n,Math.max(1,Math.floor((avail[k]||0)*.7)))]))};

/* ---- Het gat ---- */
const wallG=new T.CylinderGeometry(1,.86,1,48,6,true).translate(0,-.5,0);
const verf=(g,[boven,onder])=>{const p=g.attributes.position,c=[],a=new T.Color(boven),b=new T.Color(onder),q=new T.Color();for(let i=0;i<p.count;i++){q.copy(a).lerp(b,Math.min(1,-p.getY(i)*1.5));c.push(q.r,q.g,q.b)}g.setAttribute('color',new T.Float32BufferAttribute(c,3))};verf(wallG,SKINS[0].wand);
const wall=new T.Mesh(wallG,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide})),floor=new T.Mesh(new T.CircleGeometry(1,40).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#120b1f'}));
const ringG=new T.RingGeometry(.97,1.09,64).rotateX(-Math.PI/2),ring=new T.Mesh(ringG,new T.MeshBasicMaterial({color:'#ff6a13'})),pulse=new T.Mesh(ringG,new T.MeshBasicMaterial({color:'#fff8ea',transparent:true,depthWrite:false}));pulse.visible=false;scene.add(wall,floor,ring,pulse);
/* pijltje dat laat zien welke kant het gat op gaat; ligt buiten de rand, ook buiten uitstekende skins, en is nooit verstopt achter een huis */
const pijlVorm=k=>new T.ShapeGeometry(new T.Shape([[-.42,.62],[.68,0],[-.42,-.62],[-.2,0]].map(([x,y])=>new T.Vector2(x*k-(k-1)*.1,y*k)))).rotateX(-Math.PI/2),pijl=new T.Group();
for(const[k,kleur,n]of[[1.42,'#17357a',8],[1,'#ff6a13',9]]){const m=new T.Mesh(pijlVorm(k),new T.MeshBasicMaterial({color:kleur,transparent:true,depthTest:false,depthWrite:false}));m.renderOrder=n;pijl.add(m)}pijl.visible=false;scene.add(pijl);
const pijlTeken=()=>{const v=Math.hypot(vx,vz)/speed(R),z=mode==='play'||mode==='pause'?Math.min(1,Math.max(0,v-.08)*4):0;pijl.visible=z>.01;if(!pijl.visible)return;const m=.36*R+.32,d=R*1.45+m;pijl.position.set(hx+vx/v/speed(R)*d,.25,hz+vz/v/speed(R)*d);pijl.rotation.y=Math.atan2(-vz,vx);pijl.scale.setScalar(m);for(const c of pijl.children)c.material.opacity=z*.95};
/* de rand van de gekozen skin; bij een power-up komt er een gekleurde ring omheen */
const matS=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),rand=new T.Mesh(new T.BufferGeometry(),matS);rand.frustumCulled=false;scene.add(rand);
const skinNu=()=>[...SKINS,...LANDSKINS].find(k=>k.id===S.skin&&Opslag.heeftSkin(S,k))||SKINS[0],fxNu=()=>EFFECTEN.find(k=>k.id===S.effect&&Opslag.heeftSkin(S,k))||EFFECTEN[0];let skin=null;
const kleed=()=>{const k=skinNu();if(k===skin)return;skin=k;rand.geometry.dispose();rand.geometry=Vorm.merge(k.rand());rand.rotation.y=0;rand.visible=k!==SKINS[0];verf(wallG,k.wand);floor.material.color.set(k.wand[1])};
/* slokeffecten: één groep van hooguit 90 deeltjes */
const FXN=90,fxM=new T.MeshBasicMaterial({side:T.DoubleSide}),fxP=[];let fx=EFFECTEN[0],fxI=null;
const fxKies=()=>{const k=fxNu();if(k===fx)return;fx=k;fxP.length=0;if(fxI){scene.remove(fxI);fxI.geometry.dispose();fxI.dispose();fxI=null}if(!k.kleur.length)return;fxI=new T.InstancedMesh(k.vorm(),fxM,FXN);fxI.frustumCulled=false;const c=new T.Color;for(let i=0;i<FXN;i++)fxI.setColorAt(i,c.set(k.kleur[i%k.kleur.length]));fxI.count=0;scene.add(fxI)};
const fxSpat=n=>{if(!fxI||calm)return;for(let i=Math.min(12,3+Math.round(n*2));i--&&fxP.length<FXN;){const a=Math.random()*Math.PI*2,k=.6+Math.random()*.7;fxP.push({x:Math.cos(a)*.7,y:.1,z:Math.sin(a)*.7,vx:Math.cos(a)*fx.spreid*k,vy:(2+Math.random()*1.6)*(fx.val<0?.45:1),vz:Math.sin(a)*fx.spreid*k,d:Math.random()*6,s:(.26+Math.random()*.2),t:0,l:fx.leef*(.7+Math.random()*.5),r:R,ox:hx,oz:hz})}};
const fxQ=new T.Quaternion,fxZ=new T.Vector3(0,0,1),fxV=new T.Vector3,fxS=new T.Vector3,fxMat=new T.Matrix4;
const fxTeken=dt=>{if(!fxI)return;for(let i=fxP.length;i--;){const p=fxP[i];p.t+=dt;if(p.t>p.l){fxP.splice(i,1);continue}p.vy-=fx.val*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.d+=fx.tol*dt}
 fxP.forEach((p,i)=>{const s=p.s*p.r*Math.min(1,p.t*9)*Math.min(1,(p.l-p.t)*4);fxQ.setFromAxisAngle(fxZ,p.d).premultiply(cam.quaternion);fxMat.compose(fxV.set(p.ox+p.x*p.r,p.y*p.r,p.oz+p.z*p.r),fxQ,fxS.set(s,s,s));fxI.setMatrixAt(i,fxMat)});fxI.count=fxP.length;fxI.visible=fxP.length>0;fxI.instanceMatrix.needsUpdate=true};

/* ---- Geluid: zie geluid.js ---- */
const wake=Geluid.wek,klinkt=Geluid.speel;Geluid.zet(()=>S.geluid);
const klankNu=()=>KLANKEN.find(k=>k.id===S.klank&&Opslag.heeftSkin(S,k))||KLANKEN[0];
// naam van het model, voor dingen met een eigen geluid
const modelNaam=k=>{const i='abc'.indexOf(k);return i>=0?land.klein[i][0]:k==='mid'||k==='groot'?land[k][0]:k};

/* ---- Speltoestand ---- */
let mode='kaart',pts=0,lvl=0,left=0,klok=0,R=RAD[0],hx=0,hz=0,active=new Set,tel={},aan={stop:0,magneet:0,reus:0},verlengd=false,op=0,shake=0,sayT=0,vx=0,vz=0,einde=0,kies=new Set;
const tijd=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const M4=new T.Matrix4,Q=new T.Quaternion,Q2=new T.Quaternion,ax=new V,pos=new V,one=new V(1,1,1),up=new V(0,1,0),nil=new T.Matrix4().makeScale(0,0,0);
const place=o=>{pos.set(o.x,o.y,o.z);if(o.q)Q.copy(o.q);else Q.setFromAxisAngle(up,o.r);if(o.a&&!o.q){ax.set(o.ux,0,o.uz);Q.premultiply(Q2.setFromAxisAngle(ax,o.a))}M4.compose(pos,Q,one);o.M.set(M4.elements);if(o.slot>=0){o.m.instanceMatrix.array.set(o.M,o.slot*16);o.m.instanceMatrix.needsUpdate=true}};
const gone=o=>{o.s=2;if(o.slot>=0){o.m.setMatrixAt(o.slot,nil);o.m.instanceMatrix.needsUpdate=true}};
const maat=()=>Math.min(9,lvl+(aan.reus>0?2:0));
const reset=()=>{lvl=lev.s+(kies.has('groter')?2:0);pts=COST[lvl];op=0;left=(lev.start||lev.tijd)+(kies.has('extra')?20:0);if(lev.tour)for(const m in lev.erbij)if(m<=lvl)left+=lev.erbij[m];klok=shake=vx=vz=einde=0;verlengd=false;aan={stop:0,magneet:0,reus:0};R=RAD[lvl];[hx,hz]=home;active.clear();tel={};
 for(const o of objs){o.x=o.x0;o.z=o.z0;o.y=o.a=o.vy=o.s=0;o.w=false;o.q=o.om=null;o.kant=0;place(o)}};
const say=(t,d=1.6)=>{$('say').textContent=t;$('say').classList.add('on');sayT=d};
const leeg=()=>Math.floor(100*op/objs.length);
const klaar=()=>lev.zen?op>=objs.length:lev.maat?lvl>=lev.maat-1:Object.entries(lev.doel).every(([k,n])=>(tel[k]||0)>=n);
let hudS='',terug='kaart';
const doelen=()=>lev.zen?[t('{0}% leeg',`<b>${leeg()}</b>`)]:lev.maat?[t('Maat {0}',`<b>${Math.min(lvl+1,lev.maat)}/${lev.maat}</b>`)]:Object.entries(lev.doel).map(([k,n])=>{const c=Math.min(n,tel[k]||0),w=naam(land,k);return k==='top'?t('Slok <b>{0}</b> op',w[0]):`${w[n===1?0:1]} <b>${c}/${n}</b>`});
const hud=()=>{const s=[lev.zen?leeg():tijd(left),lvl,JSON.stringify(tel),Math.ceil(aan.stop),Math.ceil(aan.magneet),Math.ceil(aan.reus),JSON.stringify(S.kracht),Math.round(pts)].join();if(s===hudS)return;hudS=s;
 $('time').textContent=lev.zen?leeg()+'%':tijd(left);$('k-stop').hidden=!!lev.zen;$('time').classList.toggle('laag',left<=10&&!aan.stop);$('hud').classList.toggle('ijs',aan.stop>0);
 const hi=COST[lvl+1];$('phase').textContent=t('Maat {0}',maat()+1);$('fill').style.transform=`scaleX(${hi?Math.min(1,(pts-COST[lvl])/(hi-COST[lvl])):1})`;
 const G=Object.entries(lev.doel);$('goals').innerHTML=doelen().map((d,i)=>`<li${!lev.maat&&!lev.zen&&(tel[G[i][0]]||0)>=G[i][1]?' class="ok"':''}>${d}</li>`).join('');
 for(const k of['stop','magneet','reus']){const b=$('k-'+k);b.classList.toggle('aan',aan[k]>0);b.querySelector('b').textContent=aan[k]>0?Math.ceil(aan[k])+'s':S.kracht[k];b.disabled=!(S.kracht[k]>0)||aan[k]>0}};
kleed();fxKies();
const eat=o=>{fxSpat(o.t.need);o.s=1;o.vy=0;o.w=false;
 // klein beetje toeval, zodat gelijke dingen nooit precies hetzelfde vallen; o.om is de draaisnelheid
 const l=1/Math.sqrt(.35+o.h*.22);o.q=new T.Quaternion().setFromAxisAngle(up,o.r);o.om=new V((Math.random()-.5)*.35*l,(Math.random()-.5)*1.1*l,(Math.random()-.5)*.35*l);active.add(o);op++;tel[o.k]=(tel[o.k]||0)+1;if(lev.zen)zenLoon();pts+=o.t.pts*lev.m;if(o===theTop)klinkt('bouwwerk');else Geluid.slok({n:o.t.need,naam:modelNaam(o.k),pakket:klankNu().klank,pan:(o.x-hx)/(R*2.2+1)});if(o.t.need>1.9)App.tik(o.t.need>4?'HEAVY':'LIGHT');if(o.t.need>4&&!calm)shake=Math.min(.6,shake+.25);if(o===theTop){say(t('Slok!'),3);if(!calm)shake=2}
 while(lvl<9&&pts>=COST[lvl+1]){lvl++;klinkt('groei');pulse.visible=!calm;pulse.t=0;const erbij=lev.erbij?.[lvl];if(erbij&&!einde){left+=erbij;say(t('+{0} seconden!',erbij),1.8)}else say(t('Maat {0}!',maat()+1),1);App.tik('MEDIUM')}};
// Zen: bij 50, 75 en 100% de eerste keer 20 munten, meteen, zodat stoppen nooit iets kost
const ZEN=[0,50,75,100],zenLoon=()=>{const p=leeg(),n=p>=100?3:p>=75?2:p>=50?1:0,oud=ster(lev.i);if(n<=oud)return;S.ster[sleutel(lev.i)]=n;bij('munten',20*(n-oud));bewaar();klinkt('munt');meld(t('{0}% leeg',ZEN[n])+' · '+t('{0} munten','+'+20*(n-oud)))};
/* Vallen. steun = hoeveel van de voet nog op de grond rust (0: alles hangt boven het gat, 1: half erop).
   Met steun kiept het naar het gat toe en zakt het traag; zonder steun valt het recht naar beneden.
   Onder de grond duwen alleen de wanden: schuif je het gat opzij, dan neemt de wand het mee en gaat het tollen. */
const draai=new T.Quaternion,as=new V;
const lange=new V;
const val=(o,dt)=>{const n=o.t.need,h=o.h,licht=1/Math.sqrt(.35+h*.22);let dx=hx-o.x,dz=hz-o.z,d=Math.hypot(dx,dz)||1e-6;dx/=d;dz/=d;
 const steun=Math.min(1,Math.max(0,1.8*(d+n*.9-R)/(n*.9)))*Math.max(0,1+o.y/(n*.7));
 if(steun>0){const k=steun*21*licht*dt;o.om.x+=dz*k;o.om.z-=dx*k;const g=Math.min(d,steun*(1.2+R*1.6)*dt);o.x+=dx*g;o.z+=dz*g;d-=g}
 // te lang om plat door het gat te gaan: de kant die het verst boven het gat hangt duikt omlaag
 let dwars=0;if(o.lang>R*.9&&o.y>-o.lang){lange.set(o.as?0:1,0,o.as?1:0).applyQuaternion(o.q);const hoe=Math.abs(lange.y);dwars=Math.max(0,1-hoe/.8);if(hoe<.93){if(!o.kant){const c=lange.x*dx+lange.z*dz;o.kant=Math.abs(c)*d>.06*o.lang?Math.sign(c):Math.random()<.5?-1:1}
   const l=Math.hypot(lange.x,lange.z)||1,k=34*licht*(1-hoe)*dt*o.kant;o.om.x+=lange.z/l*k;o.om.z-=lange.x/l*k}}
 const rem=Math.max(.8*steun,.93*dwars);o.vy+=(14+h*1.6)*(1-rem)*dt;o.y-=o.vy*dt;
 const ruimte=Math.max(0,R-n*.8);if(o.y<0&&d>ruimte){const p=(d-ruimte)*(1-Math.exp(-dt*20)),k=Math.min(9,p/dt/R*5)*licht*dt;o.x+=dx*p;o.z+=dz*p;o.om.x+=dz*k;o.om.z-=dx*k}
 const snel=o.om.length(),top=.5+(o.lang>R*.9?5.5:3.4)*licht;if(snel>top)o.om.multiplyScalar(top/snel);const w=Math.min(snel,top)*dt;if(w>1e-6)o.q.premultiply(draai.setFromAxisAngle(as.copy(o.om).normalize(),w));
 if(o.y<-h-R){gone(o);active.delete(o)}else place(o)};
const step=(dt,ix,iz)=>{klok+=dt;for(const k in aan)aan[k]=Math.max(0,aan[k]-dt);
 if(!einde&&!aan.stop){const was=Math.ceil(left);left-=dt;const nu=Math.ceil(left);if(nu<was&&nu<=10&&nu>0)klinkt('aftellen',{laatst:nu<=3})}
 const sp=speed(R),e=1-Math.exp(-dt*10);vx+=(ix*sp-vx)*e;vz+=(iz*sp-vz)*e;hx=Math.max(-EDGE,Math.min(EDGE,hx+vx*dt));hz=Math.max(-EDGE,Math.min(EDGE,hz+vz*dt));
 const m=maat(),f=m<9&&lvl<9?Math.min(1,(pts-COST[lvl])/(COST[lvl+1]-COST[lvl]))*.35:0,goal=RAD[m]+(m<9?(RAD[m+1]-RAD[m])*f:0);R+=(goal-R)*(1-Math.exp(-dt*5));
 const trek=aan.magneet>0?R*2.2+3:0;
 for(const o of objs){if(o.s)continue;const dx=hx-o.x,dz=hz-o.z,n=o.past,far=Math.max(R+o.t.need,trek);if(dx>far||dx<-far||dz>far||dz<-far){if(o.w){o.w=false;o.a=0;place(o)}continue}
  const d=Math.hypot(dx,dz);
  if(n<=R){if(d<R-n*.4)eat(o);else if(d<trek){const g=Math.min(d,(7+R*2.5)*dt)/d;o.x+=dx*g;o.z+=dz*g;place(o)}}
  else if(d<R+n*.6){o.w=true;o.ux=dz/(d||1);o.uz=-dx/(d||1);o.a=calm?.03:(.03+.03*Math.sin(klok*26))*Math.min(1,R/n*1.4);place(o)}else if(o.w){o.w=false;o.a=0;place(o)}}
 for(const o of active)val(o,dt);
 if(!einde&&klaar()){einde=1;say(t('Gehaald!'),2);if(!lev.doel.top)klinkt('gehaald');App.juich()}
 if(einde&&(einde+=dt)>2&&!(theTop.s===1))return win();
 if(!einde&&left<=0){left=0;hud();return lose()}
 hud()};

/* ---- Schermen ---- */
const LAGEN=['kaart','pre','paused','win','lose','shop','gift','instel'];
const toon=id=>{if(mode!=='play')los();toonSaldo();$('saldo').hidden=!['pre','win','lose'].includes(id);for(const i of LAGEN)$(i).hidden=i!==id;if(id){$('say').classList.remove('on');sayT=0}if(id==='shop'&&terug==='kaart'||id==='gift'||id==='instel')$('kaart').hidden=false;$('speel').hidden=id!=='kaart';$('stijl').hidden=id!=='kaart';$('cadeau').hidden=id!=='kaart'||!Opslag.cadeauKlaar(S);$('hud').hidden=!(mode==='play'||mode==='pause');$('c').style.visibility=mode==='kaart'?'hidden':'';const f=id&&$(id).querySelector('.go');if(f&&id!=='kaart')f.focus({preventScroll:true})};
const sterren=n=>'<span class="ster" role="img" aria-label="'+t('{0} van 3 sterren',n)+'">'+[0,1,2].map(i=>`<svg viewBox="0 0 24 24"${i<n?' class="v"':''}><path d="M12 2l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z"/></svg>`).join('')+'</span>';
const toonSaldo=()=>{$('saldo').innerHTML=munt(S.munten);$('l-m').innerHTML=t('Je hebt {0}',munt(S.munten))};
const munt=n=>'<i class="munt"></i>'+n;
const X=i=>50+Math.sin(i*1.05+.4)*31,Y=i=>44+i*74;
const extraKnoppen=c=>`<div class="bonus">${[['Grand Tour',TOTAAL+c,TOURNA],['Zen',TOTAAL+LANDEN.length+c,ZENNA]].map(([n,i,na],z)=>`<button data-i="${i}"${open(i)?'':' disabled'}><b>${n}</b><small>${!open(i)?t('Haal eerst level {0}',na):z?ster(i)?t('{0}% leeg',ZEN[ster(i)]):t('Zonder klok'):ster(i)?sterren(ster(i)):t('Van klein tot reus')}</small></button>`).join('')}</div>`;
const kaart=naar=>{mode='kaart';const nu=huidig();$('munten').innerHTML=munt(S.munten);
 $('landen').innerHTML=LANDEN.map((l,c)=>{const b=c*PER_LAND,vrij=open(b),som=Array.from({length:PER_LAND},(_,n)=>ster(b+n)).reduce((a,v)=>a+v,0);
  const pt=Array.from({length:PER_LAND},(_,n)=>[X(n+c*3),Y(PER_LAND-1-n)]);let d=`M50 -20`;let[px,py]=[50,-20];for(const[x,y]of[...[...pt].reverse(),[50,Y(9)+74]]){d+=`C${px} ${(py+y)/2} ${x} ${(py+y)/2} ${x} ${y}`;[px,py]=[x,y]}
  return`<section style="background:${l.bg}"${vrij?'':' class="dicht"'}><header><div><h2${t(l.naam).length>8?' class="lang"':''}>${t(l.naam)}</h2><p>${vrij?t('{0} van 30 sterren',som):t('Speel eerst {0} uit',t(LANDEN[c-1].naam))}</p>${(n=>n?`<button class="beter" data-land="${c}">${n===1?t('1 level kan nog beter'):t('{0} levels kunnen nog beter',n)}</button>`:'')(Array.from({length:PER_LAND},(_,n)=>ster(b+n)).filter(x=>x===1||x===2).length)}</div><img alt="" data-c="${c}" src="prenten/top-${c}.webp"></header>
  ${extraKnoppen(c)}<div class="pad"><b class="hier" aria-hidden="true" style="${X(c*3)>50?'left':'right'}:20px">${t(l.naam)}</b><svg viewBox="0 0 100 784" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>${pt.map(([x,y],n)=>{const i=b+n,o=open(i);return`<button class="knoop${i===nu&&!S.test?' nu':''}${ster(i)===3?' vol':''}${n===9?' eind':''}" style="left:${x}%;top:${y}px" data-i="${i}"${o?'':' disabled'} aria-label="${t(o?'{0}, level {1}':'{0}, level {1}, nog dicht',t(l.naam),n+1)}">${n+1}${ster(i)?sterren(ster(i)):''}</button>`}).join('')}</div></section>`}).join('');
 $('test').checked=S.test;$('speel').lastChild.textContent=t('Speel level {0}',nu%PER_LAND+1);stijlKnop();toon('kaart');const doel=$('landen').querySelector(`[data-i="${naar??nu}"]`);if(doel)$('kaart').scrollTop=doel.getBoundingClientRect().top-$('kaart').getBoundingClientRect().top+$('kaart').scrollTop-innerHeight*.55;};
let L=null;
const pre=i=>{if(!open(i))return;L=i>=TOTAAL?extraInfo((i-TOTAAL)%LANDEN.length,i>=TOTAAL+LANDEN.length):levelInfo(Math.floor(i/PER_LAND),i%PER_LAND+1);kies.clear();gratisOp=false;bouwStad(L);reset();mode='pre';snap=true;
 $('p-t').textContent=L.tour||L.zen?(L.zen?'Zen':'Grand Tour')+': '+t(land.naam):t('{0}, level {1}',t(land.naam),L.n);$('p-g').innerHTML=(L.zen?[t('Slok de hele stad op')]:lev.maat?[t('Groei tot <b>maat {0}</b>',lev.maat)]:Object.entries(lev.doel).map(([k,n])=>k==='top'?t('Slok <b>{0}</b> op',naam(land,k)[0]):`<b>${n}</b> ${naam(land,k)[n===1?0:1]}`)).map(x=>`<li>${x}</li>`).join('');$('p-u').hidden=i>0;$('p-3').innerHTML=L.zen?t('Munten bij 50%, 75% en 100% leeg.'):sterren(ster(i))+t('3 sterren: houd {0} over',tijd(L.tijd*.4));preKracht();toon('pre')};
const preKracht=()=>{toonSaldo();$('p-s').textContent=L.zen?t('Geen klok. Stop wanneer je wilt.'):L.tour?t('Je begint met {0}. Groeien geeft extra tijd.',tijd(L.start+(kies.has('extra')?20:0))):t('Je hebt {0} de tijd',tijd(L.tijd+(kies.has('extra')?20:0)));$('p-k').innerHTML=(L.zen?[]:['groter','extra']).filter(k=>k!=='groter'||!L.maat||L.s+2<L.maat-1).map(k=>`<button class="kracht" data-k="${k}" aria-pressed="${kies.has(k)}">${icoon(k)}<span>${t(KRACHT[k].t)}</span><b>${S.kracht[k]||munt(KRACHT[k].p)}</b></button>`).join('');toonGratis()};
$('p-k').onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(!k)return;if(kies.has(k))kies.delete(k);else{if(!S.kracht[k]&&!koop(k)){terug='pre';return haalMunten(KRACHT[k].p,'terug')}kies.add(k)}preKracht()};
// Gratis power-up voor een filmpje: alleen bij het bouwwerk (level 10) of als dit level al eens niet lukte, en één keer per poging
const mislukt=new Set;let gratisOp=false;
const gratis=()=>gratisOp||L.zen||L.n!==PER_LAND&&!mislukt.has(L.i)?null:['groter','extra'].find(k=>!kies.has(k)&&(k!=='groter'||!L.maat||L.s+2<L.maat-1));
const toonGratis=()=>{const k=gratis();$('p-a').hidden=!k;if(k)$('p-a').textContent=t(App.zonder?'Gratis: {0}':App.native?'Gratis met een filmpje: {0}':'Gratis met testreclame: {0}',t(KRACHT[k].t))};
$('p-a').onclick=()=>Reclame.beloning(()=>{const k=gratis();if(mode!=='pre'||!k)return;gratisOp=true;bij(k,1);bewaar();kies.add(k);preKracht()});
// Uiterlijk: skins, slokeffecten en landskins
let kiest=null,tab='kracht';const isFx=k=>k.id.startsWith('fx-'),prent=k=>k.plaatje||'prenten/'+(k.land===undefined?k.id:'land-'+k.land)+'.webp',STIJL=[['k-l',SKINS],['e-l',EFFECTEN],['n-l',KLANKEN],['l-l',LANDSKINS]],ALLES=[...SKINS,...EFFECTEN,...KLANKEN,...LANDSKINS];
const inGebruik=k=>k===skinNu()||k===fxNu()||k===klankNu();
const toonStijl=()=>{kiest=kiest||skinNu();for(const[id,l]of STIJL){const e=$(id);if(!e.children.length)e.innerHTML=l.map(k=>`<button data-id="${k.id}"><img alt="" src="${prent(k)}"><span>${t(k.naam)}</span><small></small></button>`).join('');
  l.forEach((k,i)=>{const b=e.children[i],van=Opslag.heeftSkin(S,k);b.setAttribute('aria-pressed',k===kiest);b.classList.toggle('dicht',k.land!==undefined&&!van);b.lastChild.innerHTML=inGebruik(k)?t('In gebruik'):van?t('Van jou'):k.pakket?t('Startpakket'):k.land!==undefined?t('{0} van 30 ★',Opslag.landSter(S,k.naam)):munt(k.prijs)})}
 const van=Opslag.heeftSkin(S,kiest),nu=inGebruik(kiest),te=kiest.prijs-S.munten,land=kiest.land!==undefined&&!van;const pk=kiest.pakket&&!van;const kort=!van&&!land&&!pk&&te>0;$('k-te').hidden=!kort;$('k-te').innerHTML=t('Nog {0} nodig',munt(te));$('k-go').disabled=nu||land;$('k-go').innerHTML=pk?t('Bekijk het startpakket'):nu?t('In gebruik'):van?t('Gebruiken'):land?t('Haal 30 sterren in {0}',t(kiest.naam)):kort?t('Munten halen'):t('Ontgrendelen voor {0}',munt(kiest.prijs));};
$('t-stijl').onclick=e=>{const id=e.target.closest('button')?.dataset.id;if(id){kiest=ALLES.find(k=>k.id===id);toonStijl();if(kiest.klank)[.35,1.8,5].forEach((n,i)=>setTimeout(()=>klinkt('slok',{n,pakket:kiest.klank,stof:['eten','fiets','steen'][i]}),120+i*420))}};
$('k-go').onclick=()=>{if(kiest.pakket&&!Opslag.heeftSkin(S,kiest))return winkel(terug,'munt');if(!Opslag.heeftSkin(S,kiest)){if(!Opslag.koopSkin(S,kiest))return haalMunten(kiest.prijs,'stijl');klinkt('ontgrendel');App.juich();meld(t('Ontgrendeld: {0}',t(kiest.naam)))}if(kiest.klank)S.klank=kiest.id;else if(isFx(kiest))S.effect=kiest.id;else S.skin=kiest.id;bewaar();kleed();winkel(terug)};
$('stijl').onclick=()=>{wake();kiest=null;winkel('kaart','stijl')};const stijlKnop=()=>{$('stijl').firstChild.src=prent(skinNu())};
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b)winkel(terug,b.dataset.t)};
$('tabs').onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;const l=['kracht','stijl','munt'],n=l[(l.indexOf(tab)+d+3)%3];winkel(terug,n);$('tab-'+n).focus()};
$('s-pak').onclick=()=>{if(!Opslag.koopPak(S))return haalMunten(Opslag.PAK.prijs,'kracht');bewaar();klinkt('munt');meld(t('Je hebt nu 5 extra van elke power-up.'));winkel(terug)};
// Dagelijks cadeau
const toonCadeau=()=>{const stap=S.cadeau.n%7;$('g-l').innerHTML=Opslag.CADEAUS.map((n,i)=>`<li class="${i<stap?'al':i===stap?'nu':''}">${t('Dag {0}',i+1)}<b>${munt(n)}${i===6?' + '+icoon('reus'):''}</b></li>`).join('');toon('gift')};
const pak=keer=>{const w=Opslag.pakCadeau(S,keer);if(w){bewaar();klinkt('cadeau');App.juich();meld(t('Gekregen: {0}',t('{0} munten',w.munten)+(w.reus?' + '+w.reus+'× '+t(KRACHT.reus.t):'')))}const y=$('kaart').scrollTop;kaart();$('kaart').scrollTop=y};
$('cadeau').onclick=()=>{wake();toonCadeau()};$('g-p').onclick=()=>pak(1);$('g-a').onclick=()=>Reclame.beloning(()=>pak(2));$('g-x').onclick=()=>toon('kaart');
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&mode==='kaart'&&$('gift').hidden&&$('shop').hidden)$('cadeau').hidden=!Opslag.cadeauKlaar(S)});
const koop=k=>{if(S.munten<KRACHT[k].p)return false;bij('munten',-KRACHT[k].p);bij(k,1);bewaar();return true};
const begin=()=>{wake();kleed();fxKies();fxP.length=0;for(const k of kies)bij(k,-1);bewaar();reset();mode='play';klinkt('start');hudS='';toon();hud();say(t(lev.maat?'Groei!':'Slok ze op!'),1.6)};
let nieuw=0;
const win=()=>{mode='win';if(L.zen){$('w-t').textContent=t('{0} is helemaal leeg!',t(land.naam));$('w-s').innerHTML='';$('w-p').textContent=t('Tijd: {0}',tijd(klok));$('w-n').hidden=$('w-a').hidden=true;klinkt('sterren',{n:3});return toon('win')}const i=L.i,/* de tijd zoals die op het scherm staat (naar boven afgerond) telt */haalt=d=>Math.ceil(left)>=Math.ceil(L.tijd*d),n=verlengd?1:haalt(.4)?3:haalt(.18)?2:1,oud=ster(i);nieuw=(Math.max(0,n-oud)*20+5)*(L.tour?2:1);const landVol=n>oud&&Opslag.landSter(S,land.naam)+n-oud===30;if(n>oud)S.ster[sleutel(i)]=n;if(landVol)meld(t('Nieuwe landskin: {0}',t(land.naam)));else if(!oud&&(L.n===TOURNA||L.n===ZENNA))meld(t('Ontgrendeld: {0}',(L.n===TOURNA?'Grand Tour':'Zen')+' '+t(land.naam)));bij('munten',nieuw);bewaar();
 $('w-t').textContent=L.n===PER_LAND||L.tour?t('{0} is op!',t(land.naam)):t('Level gehaald!');$('w-s').innerHTML=sterren(n);
 const vol=LANDEN[L.ci+1];$('w-p').innerHTML=(L.n===PER_LAND?vol?t('Volgende bestemming: {0}.',t(vol.naam))+' ':t('Je hebt de hele wereld opgeslokt.')+' ':'')+t('Nog {0} over. Je verdient {1}',tijd(left),munt(nieuw));
 $('w-n').hidden=i+1>=TOTAAL;$('w-a').hidden=false;klinkt('sterren',{n});toon('win');if(App.native&&!verlengd&&Opslag.magVragen(S,n)){const dit=L;setTimeout(()=>{if(mode==='win'&&L===dit&&$('ad').hidden&&$('wacht').hidden)App.beoordeel()},2600)}bewaar()};
const loseKnop=()=>{toonSaldo();$('l-k').innerHTML=S.munten<30?t('Munten halen'):t('Voor {0}',munt(30))};
const lose=()=>{mode='lose';mislukt.add(L.i);{const G=Object.entries(lev.doel);$('l-g').innerHTML=doelen().map((x,i)=>`<li${!lev.maat&&!lev.zen&&(tel[G[i][0]]||0)>=G[i][1]?' class="ok"':''}>${x}</li>`).join('')}$('l-x').hidden=verlengd;loseKnop();klinkt('opnieuw');toon('lose')};
const verder=()=>{verlengd=true;left=20;mode='play';hudS='';toon();hud()};
$('l-k').onclick=()=>{if(S.munten<30){terug='lose';return haalMunten(30,'terug')}bij('munten',-30);bewaar();verder()};$('l-a').onclick=()=>Reclame.beloning(verder);
$('w-a').onclick=()=>Reclame.beloning(()=>{bij('munten',nieuw);bewaar();$('w-a').hidden=true;toonSaldo();$('w-p').innerHTML=t('Verdubbeld! Je verdient samen {0}',munt(nieuw*2))});
$('w-n').onclick=()=>L.n===PER_LAND?kaart(L.i+1):pre(L.i+1);
for(const b of document.querySelectorAll('[data-kaart]'))b.onclick=()=>kaart(L?.i);for(const b of document.querySelectorAll('[data-opnieuw]'))b.onclick=()=>pre(L.i);
/* Munten tekort: naar het tabblad Munten, en vanzelf terug zodra er genoeg zijn */
let tekort=null;
const haalMunten=(prijs,naar)=>{const van=terug;winkel(van,'munt');tekort={prijs,naar};winkel(van)};
const sluitWinkel=()=>{tekort=null;if(terug==='pre'){preKracht();toon('pre')}else if(terug==='lose'){loseKnop();toon('lose')}else kaart()};
const winkel=(van,naar)=>{if(naar)tekort=null;if(tekort&&S.munten>=tekort.prijs){const n=tekort.naar;tekort=null;if(n==='terug'){terug=van;return sluitWinkel()}return winkel(van,n)}
 const was=$('shop').hidden;terug=van;if(naar||was){if((naar||'kracht')!==tab||was)$('shop').scrollTop=0;tab=naar||'kracht'}for(const k of['kracht','stijl','munt']){$('t-'+k).hidden=k!==tab;const b=$('tab-'+k);b.setAttribute('aria-selected',k===tab);b.tabIndex=k===tab?0:-1}$('k-go').hidden=tab!=='stijl';if(tab==='munt'&&!$('s-start').hidden&&!$('s-start').firstChild.src)$('s-start').firstChild.src=prent(SKINS.find(k=>k.pakket));$('k-te').hidden=true;if(tab==='stijl')toonStijl();$('s-pp').innerHTML=munt(Opslag.PAK.prijs);$('s-pv').textContent=procent(Opslag.PAK.prijs,losKopen(Opslag.PAK.aantal));$('munten').innerHTML=munt(S.munten);$('s-m').innerHTML=munt(S.munten);$('s-l').innerHTML=Object.entries(KRACHT).map(([k,v])=>`<li>${icoon(k)}<div><b>${t(v.t)}</b><span>${t('{0}. Je hebt er {1}.',t(v.u),S.kracht[k])}</span></div><button data-k="${k}"${S.munten<v.p?' class="duur"':''} aria-label="${t('Koop {0} voor {1} munten',t(v.t),v.p)}">${munt(v.p)}</button></li>`).join('');toonPakketten();$('s-t').hidden=!tekort;$('t-munt').classList.toggle('kort',!!tekort);$('s-t').innerHTML=tekort?t('Nog {0} nodig',munt(tekort.prijs-S.munten)):'';{let ok=null;for(const b of $('s-p').children)if(tekort&&!ok&&App.PAKKET[b.dataset.id]>=tekort.prijs-S.munten)(ok=b).classList.add('past')}if(was)toon('shop')};
let pakketten=[];
// Voordeel ten opzichte van los kopen, naar beneden afgerond. Bij echt geld telt de prijs per munt van het kleinste pakket, in de valuta van de speler.
const losKopen=n=>Object.values(KRACHT).reduce((a,v)=>a+v.p*n,0),procent=(betaal,waard)=>{const p=Math.floor((1-betaal/waard)*100+1e-9);return p>0?t('{0}% voordeel',p):''};
const geldVoordeel=(p,munten)=>{const k=pakketten.filter(x=>App.PAKKET[x.id]).sort((a,b)=>App.PAKKET[a.id]-App.PAKKET[b.id])[0];return k&&k.bedrag>0&&p.bedrag>0?procent(p.bedrag,munten*k.bedrag/App.PAKKET[k.id]):''};
const toonPakketten=()=>{const z=pakketten.find(p=>p.id===App.ZONDER),st=pakketten.find(p=>p.id===App.START),munten=pakketten.filter(p=>p!==z&&p!==st);$('s-start').hidden=!st||App.start||!!S.betaald.startpakket;if(st){$('s-sp').textContent=st.prijs;$('s-sv').textContent=geldVoordeel(st,Opslag.START.munten+losKopen(Opslag.START.aantal));$('s-si').textContent=t('{0}, 3 van elke power-up en de skin Diamant. Eén keer te koop.',t('{0} munten',Opslag.START.munten))}$('s-z').hidden=!z||App.zonder;if(z)$('s-zp').textContent=z.prijs;$('s-zj').hidden=!App.zonder;$('s-h').hidden=!App.native||tab!=='munt'||App.gekocht&&App.start;{const v=$('s-v');v.hidden=!App.native||App.zonder;v.disabled=!Opslag.kanVrij(S);v.innerHTML=t('Of speel het vrij met {0}',munt(Opslag.VRIJ))}
 if(App.zonder){const o=Opslag.gratisOver(S);$('s-a').disabled=!o;$('s-a').textContent=o?t('40 munten gratis (vandaag nog {0}×)',o):t('Morgen zijn er weer gratis munten')}else $('s-a').disabled=false;
 $('s-p').innerHTML=munten.map(p=>`<button data-id="${p.id}"><span>${munt(App.PAKKET[p.id])}<em>${geldVoordeel(p,App.PAKKET[p.id])}</em></span><b></b></button>`).join('');$('s-uitleg').hidden=!munten.some(p=>geldVoordeel(p,App.PAKKET[p.id]));[...$('s-p').children].forEach((b,i)=>b.lastChild.textContent=munten[i].prijs)};
const haalOp=async()=>{try{const had=App.zonder,l=await App.openstaand(),n=await ontvang(l);await App.bezit();if(App.start&&Opslag.geefStart(S)){await bewaar();ververs()}if(n&&l.some(a=>App.PAKKET[a.product]))meld(t('Betaald. Je munten zijn bijgeschreven.'));if(n||had!==App.zonder){appKlaar();ververs()}}catch(e){}};
ververs=()=>{toonSaldo();$('munten').innerHTML=munt(S.munten);if(!$('shop').hidden)winkel(terug);else if(mode==='kaart'&&$('gift').hidden&&$('instel').hidden&&!$('kaart').hidden){const y=$('kaart').scrollTop;kaart();$('kaart').scrollTop=y}};
let koopt=false;const kopen=async id=>{if(!id||koopt)return;koopt=true;$('wacht').hidden=false;try{const a=await App.koop(id);if(a.status==='gekocht'){await ontvang([a]);App.juich();meld(t(id===App.START?'Startpakket ontvangen. Veel plezier!':id===App.ZONDER?'Alles zonder filmpjes staat aan. Bedankt!':'Betaald. Je munten zijn bijgeschreven.'));appKlaar();ververs()}else if(a.status==='wacht')meld(t('De aankoop wacht nog op goedkeuring.'))}catch(err){meld(t('De aankoop is niet gelukt.'))}$('wacht').hidden=true;koopt=false};
$('s-p').onclick=e=>kopen(e.target.closest('button')?.dataset.id);$('s-z').onclick=()=>kopen(App.ZONDER);$('s-start').onclick=()=>kopen(App.START);
$('s-v').onclick=()=>{if(!Opslag.speelVrij(S))return;bewaar();App.juich();klinkt('ontgrendel');meld(t('Alles zonder filmpjes staat aan. Bedankt!'));appKlaar();ververs()};
$('s-h').onclick=async()=>{if(koopt)return;koopt=true;$('wacht').hidden=false;try{const ja=await App.herstel();if(App.start&&Opslag.geefStart(S))await bewaar();meld(t(ja?'Je aankopen zijn hersteld.':'Er is geen eerdere aankoop gevonden.'));appKlaar();ververs()}catch(e){meld(t('Herstellen is niet gelukt.'))}$('wacht').hidden=true;koopt=false};
addEventListener('globbleAankoop',haalOp);
$('taal').value=TAAL;$('taal').onchange=e=>{try{localStorage.setItem('globble.taal',e.target.value)}catch(_){}location.reload()};$('keuze').onclick=()=>App.privacyKeuze();
const appKlaar=bekend=>{for(const[i,a,b,z]of[['w-a','Verdubbel je munten met testreclame','Verdubbel je munten met een filmpje','Verdubbel je munten'],['l-a','Testreclame kijken','Filmpje kijken','Gratis doorspelen'],['s-a','Testreclame kijken: 40 munten','Filmpje kijken: 40 munten','40 munten gratis'],['g-a','Dubbel cadeau met testreclame','Dubbel cadeau met een filmpje','Dubbel cadeau']])$(i).textContent=t(App.zonder?z:App.native?b:a);toonPakketten();$('testrij').hidden=!App.test;if(bekend&&!App.test)S.test=false;$('keuze').hidden=!App.privacyKnop};
$('s-l').onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(!k)return;if(koop(k)){klinkt('munt');winkel(terug)}else haalMunten(KRACHT[k].p,'kracht')};
$('s-a').onclick=()=>Reclame.beloning(()=>{if(App.zonder&&!Opslag.neemGratis(S))return;bij('munten',40);bewaar();winkel(terug)});$('s-x').onclick=()=>sluitWinkel();
$('winkel').onclick=()=>{wake();winkel('kaart')};$('speel').onclick=()=>{wake();pre(huidig())};
$('tandwiel').onclick=()=>{$('i-geluid').checked=S.geluid;toon('instel')};$('i-x').onclick=()=>toon('kaart');$('i-test').onclick=async()=>{S.geluid=true;$('i-geluid').checked=true;bewaar();geluid();wake();const i=await App.geluidInfo();await new Promise(r=>setTimeout(r,250));klinkt('gehaald');await new Promise(r=>setTimeout(r,250));const g=Geluid.toestand;
 meld(g.staat!=='running'||g.fout?t('Geluid start niet ({0}). Sluit de app af en open hem opnieuw.',g.fout||g.staat):i&&i.volume<=0?t('Het volume staat op nul. Zet het hoger met de knoppen opzij.'):i?t('Je hoort nu een deuntje. Volume {0}%, via {1}.',Math.round(i.volume*100),i.uitgang):t('Je hoort nu een deuntje.'))};
$('i-geluid').onchange=e=>{S.geluid=e.target.checked;bewaar();geluid()};
$('landen').onclick=e=>{const m=e.target.closest('.beter');if(m){for(let n=0;n<PER_LAND;n++){const i=m.dataset.land*PER_LAND+n;if(ster(i)===1||ster(i)===2){const k=$('landen').querySelector(`[data-i="${i}"]`);k.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'});k.classList.remove('wijs');void k.offsetWidth;k.classList.add('wijs');k.focus({preventScroll:true});break}}return}const b=e.target.closest('.knoop,.bonus button');if(b){wake();pre(+b.dataset.i)}};
$('test').onchange=e=>{S.test=e.target.checked;bewaar();const y=$('kaart').scrollTop;kaart();$('kaart').scrollTop=y;toon('instel')};
$('p-go').onclick=begin;
$('krachten').innerHTML=['stop','magneet','reus'].map(k=>`<button id="k-${k}" data-k="${k}" aria-label="${t(KRACHT[k].t)}">${icoon(k)}<b></b></button>`).join('');
$('krachten').onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(!k||mode!=='play'||einde||aan[k]>0||!S.kracht[k])return;bij(k,-1);bewaar();aan[k]=KRACHT[k].tik;say(t(KRACHT[k].t)+'!',1);klinkt(k);hud()};

/* ---- Besturing ---- */
let pid=null,ox=0,oy=0,jx=0,jz=0;const keys=new Set,cv=$('c');function los(){pid=null;jx=jz=0;keys.clear()}
cv.addEventListener('pointerdown',e=>{if(pid!==null)return;pid=e.pointerId;ox=e.clientX;oy=e.clientY;jx=jz=0;try{cv.setPointerCapture(pid)}catch(_){}wake()});
cv.addEventListener('pointermove',e=>{if(e.pointerId!==pid)return;let x=e.clientX-ox,y=e.clientY-oy;const l=Math.hypot(x,y),m=46;if(l>m){ox+=x*(1-m/l);oy+=y*(1-m/l);x*=m/l;y*=m/l}if(l<5)jx=jz=0;else{jx=x/m;jz=y/m}});
const lift=e=>{if(e.pointerId===pid){pid=null;jx=jz=0}};cv.addEventListener('pointerup',lift);cv.addEventListener('pointercancel',lift);
cv.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});for(const t of['gesturestart','contextmenu'])document.addEventListener(t,e=>e.preventDefault(),{passive:false});
const dir={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]};
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey)return;if(dir[e.code]&&mode==='play'){keys.add(e.code);e.preventDefault()}if((e.code==='Escape'||e.code==='KeyP')&&!e.repeat)mode==='play'?pause():mode==='pause'&&resume()});addEventListener('keyup',e=>keys.delete(e.code));
const pause=()=>{if(mode!=='play')return;mode='pause';keys.clear();pid=null;jx=jz=0;$('z-p').textContent=lev.zen?t('{0}% leeg',leeg()):t('De klok staat stil.');toon('paused')},resume=()=>{wake();mode='play';toon()};
$('res').onclick=resume;$('pau').onclick=pause;
const geluid=()=>{$('snd').setAttribute('aria-pressed',S.geluid);$('wave').style.opacity=S.geluid?1:0};geluid();$('snd').onclick=()=>{S.geluid=!S.geluid;bewaar();wake();geluid()};
document.addEventListener('visibilitychange',()=>document.hidden&&pause());addEventListener('blur',()=>keys.clear());

/* ---- Beeld ---- */
let W=1,H=1,dpr=DPR,traag=0;const fit=()=>{W=innerWidth;H=innerHeight;gl.setPixelRatio(dpr);gl.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()};addEventListener('resize',fit);fit();
const look=new V,tmp=new V,m2=new T.Matrix4,sv=new V;let camD=150,spin=0,snap=true;
// Grondvlak dat de camera ziet; voorwerpen daarbuiten gaan niet naar de grafische chip. Hoge gebouwen en schaduwen krijgen extra ruimte.
const ray=new V;let beeld=0,zeven=true;const zeef=()=>{cam.updateMatrixWorld();let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){ray.set(a,b,.5).unproject(cam).sub(cam.position);const f=ray.y<-1e-3?Math.min(900,-cam.position.y/ray.y):900,x=cam.position.x+ray.x*f,z=cam.position.z+ray.z*f;x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}
 const m=4+R;for(const im of bouw){if(!im.lijst)continue;const A=im.instanceMatrix.array;let n=0;for(const o of im.lijst){const r=o.t.need+m,h=o.h;if(o.s===2||zeven&&h<15&&(o.x+r+h*.7<x0||o.x-r>x1||o.z+r<z0||o.z-r-h*1.4>z1)){o.slot=-1;continue}A.set(o.M,n*16);o.slot=n++}im.count=n;im.visible=n>0;im.instanceMatrix.needsUpdate=true}};
const kwijt=()=>gl.getContext().isContextLost();
const draw=dt=>{if(kwijt())return;const menu=mode==='pre'||(mode==='shop'),tan=Math.tan(cam.fov*Math.PI/360),w=menu?lev.N*18:8+R*6.4,want=Math.max(w/(2*tan*cam.aspect),w*.95/(2*tan)),k=calm||snap?1:1-Math.exp(-dt*2.6);camD+=(want-camD)*k;const kk=calm||snap?1:1-Math.exp(-dt*7);snap=false;
 look.x+=((menu?theTop.x0:hx)-look.x)*kk;look.z+=((menu?theTop.z0+camD*.17:hz)-look.z)*kk;const el=menu?.72:1.02;tmp.set(0,Math.sin(el)*camD,Math.cos(el)*camD);shake=Math.max(0,shake-dt*1.4);const sh=shake*R*.05;
 cam.position.copy(look).add(tmp);cam.position.x+=(Math.random()-.5)*sh;cam.position.y+=(Math.random()-.5)*sh;cam.near=camD*.15;cam.far=camD*3+300;cam.updateProjectionMatrix();cam.lookAt(look);
 if(beeld++%5===0||menu||dt===0||dt>.1)zeef();U.hole.value.set(hx,hz,R);U.eye.value.copy(cam.position);const dep=R*2.4+1;wall.position.set(hx,0,hz);wall.scale.set(R,dep,R);floor.position.set(hx,-dep,hz);floor.scale.setScalar(R);ring.position.set(hx,.14,hz);{const kracht=aan.magneet>0||aan.reus>0;ring.visible=skin===SKINS[0]||kracht;ring.scale.setScalar(R*(skin===SKINS[0]?1:1.32))}rand.position.set(hx,.13,hz);rand.scale.setScalar(R);if(!calm)rand.rotation.y+=dt*skin.draai;ring.material.color.set(aan.magneet>0?'#e8352e':aan.reus>0?'#ffd34d':'#ff6a13');
 if(pulse.visible){pulse.t+=dt*1.7;pulse.position.set(hx,.2,hz);pulse.scale.setScalar(R*(1+pulse.t*1.6));pulse.material.opacity=1-pulse.t;if(pulse.t>=1)pulse.visible=false}
 const s=camD*.61,sc=sun.shadow.camera;sc.left=sc.bottom=-s;sc.right=sc.top=s;sc.near=1;sc.far=s*4+120;sc.updateProjectionMatrix();sun.target.position.copy(look);sun.position.set(look.x-s*.9,s*1.5+50,look.z+s*.35);sun.shadow.normalBias=s*.0016;
 if(!calm)spin+=dt*.7;
 if(sails){const z=mills[0].m.geometry.z;mills.forEach((o,i)=>{if(o.s===2)M4.copy(nil);else{M4.fromArray(o.M);M4.multiply(m2.makeRotationZ(spin+i).scale(sv.set(z,z,z)).setPosition(0,10.4*z,2.8*z))}sails.setMatrixAt(i,M4)});sails.instanceMatrix.needsUpdate=true}
 if(sayT>0&&(sayT-=dt)<=0)$('say').classList.remove('on');
 if(mode==='play')wijs();pijlTeken();fxTeken(dt);gl.render(scene,cam)};
// wijzer naar het dichtstbijzijnde doel dat buiten beeld staat
const wijs=()=>{let t=null,b=1e9,zicht=false;for(const o of objs){if(o.s||!(lev.zen?objs.length-op<=60:lev.doel[o.k]>(tel[o.k]||0)))continue;const d=(o.x-hx)**2+(o.z-hz)**2;if(d<b){b=d;t=o}}
 if(t){tmp.set(t.x,1,t.z).project(cam);zicht=Math.abs(tmp.x)<.95&&tmp.y<.72&&tmp.y>-.9}
 $('wijs').hidden=!t||zicht;if(t&&!zicht){$('w-naam').textContent=naam(land,t.k)[0];const dx=t.x-hx,dz=t.z-hz,q=Math.min((W/2-$('wijs').offsetWidth/2-10)/Math.abs(dx||1e-6),(dz<0?H/2-190:H/2-130)/Math.abs(dz||1e-6));$('wijs').style.transform=`translate(${W/2+dx*q}px,${H/2+dz*q}px) translate(-50%,-50%)`;$('arr').style.transform=`rotate(${Math.atan2(dz,dx)}rad)`}};

/* ---- Plaatjes van de beroemde bouwwerken voor de kaart ---- */
const mini=new T.Scene();mini.background=new T.Color();mini.add(new T.HemisphereLight('#fff6e4','#8aa0c0',.74));{const s=new T.DirectionalLight('#fff0d2',.55);s.position.set(-3,5,4);mini.add(s)}
const matM=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),mc=new T.PerspectiveCamera(24,1,1,900);
const plaatje=c=>{const l=LANDEN[c],g=Vorm.merge(Vorm.top[l.top[0]]()),m=new T.Mesh(g,matM);g.computeBoundingBox();const h=g.boundingBox.max.y,r=Math.max(h*.56,10.5);mini.background.set(l.bg);mini.add(m);m.rotation.y=-.35;
 const d=r/Math.tan(12*Math.PI/180)*1.08;mc.position.set(0,h/2+d*.3,d*.95);mc.lookAt(0,h/2,0);mc.updateProjectionMatrix();gl.setPixelRatio(1);gl.setSize(480,480,false);gl.render(mini,mc);const u=$('c').toDataURL('image/webp',1);mini.remove(m);g.dispose();fit();return u};
const maakSkin=k=>{if(kwijt())return null;const g=Vorm.merge(k.rand()),w=wallG.clone(),grond=new T.Mesh(new T.RingGeometry(.99,9,64).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#9fd06a'})),m=new T.Mesh(g,matS),wa=new T.Mesh(w,wall.material),fl=new T.Mesh(floor.geometry,new T.MeshBasicMaterial({color:k.wand[1]}));verf(w,k.wand);wa.scale.y=2;fl.position.y=-2;m.position.y=.02;mini.background.set('#9fd06a');mini.add(grond,m,wa,fl);
 mc.position.set(0,6.4,5);mc.lookAt(0,.08,-.04);mc.updateProjectionMatrix();gl.setPixelRatio(1);gl.setSize(400,400,false);gl.render(mini,mc);const u=$('c').toDataURL('image/webp',.88);mini.remove(grond,m,wa,fl);for(const x of[g,w,grond.geometry])x.dispose();fit();return u};
const maakEffect=k=>{if(kwijt())return null;mini.background.set('#9fd06a');const g=new T.Group,vorm=k.vorm(),ms=k.kleur.map(c=>new T.MeshBasicMaterial({color:c,side:T.DoubleSide}));mc.position.set(0,0,10);mc.lookAt(0,0,0);mc.updateProjectionMatrix();
 if(!ms.length){ms.push(new T.MeshBasicMaterial({color:'#6f9a48'}));const m=new T.Mesh(new T.RingGeometry(.8,1,40),ms[0]),b=new T.Mesh(new T.PlaneGeometry(1.8,.2),ms[0]);b.rotation.z=.78;g.add(m,b)}else for(let i=0;i<11;i++){const a=i*2.4,r=.42*Math.sqrt(i),m=new T.Mesh(vorm,ms[i%ms.length]);m.position.set(Math.cos(a)*r,Math.sin(a)*r,i*.01);m.rotation.z=k.tol?Math.sin(i*5)*.6:0;m.scale.setScalar(.72+.2*(i%3));g.add(m)}
 mini.add(g);gl.setPixelRatio(1);gl.setSize(400,400,false);gl.render(mini,mc);const u=$('c').toDataURL('image/webp',.88);mini.remove(g);vorm.dispose();g.children.forEach(m=>m.geometry.dispose());ms.forEach(m=>m.dispose());fit();return u};
// Alleen voor test/prenten.js, dat de plaatjes in www/prenten maakt; het spel zelf tekent ze niet
const maakPrent=id=>{if(id.startsWith('top-'))return plaatje(+id.slice(4));const k=ALLES.find(k=>k.id===id);return isFx(k)?maakEffect(k):maakSkin(k)};

let last=0;const frame=n=>{requestAnimationFrame(frame);const ms=n-last,dt=Math.min(.05,ms/1000||0);last=n;
 if(mode==='play'&&ms<500){traag=ms>38?traag+1:Math.max(0,traag-2);if(traag>60){traag=0;if(dpr>1){dpr=Math.max(1,dpr*.75);fit()}else if(sun.shadow.mapSize.x>1024){sun.shadow.mapSize.set(1024,1024);sun.shadow.map?.dispose();sun.shadow.map=null}}}
 if(mode==='kaart'||!lev)return;
 if(mode==='play'){let x=jx,z=jz;for(const k of keys){x+=dir[k][0];z+=dir[k][1]}const l=Math.hypot(x,z);if(l>1){x/=l;z/=l}step(dt,x,z)}
 if(mode==='play'||mode==='pre')draw(dt)};
addEventListener('resize',()=>{if(lev&&mode!=='kaart')draw(0)});

cv.addEventListener('webglcontextlost',()=>pause());cv.addEventListener('webglcontextrestored',()=>setTimeout(()=>{if(lev&&mode!=='kaart'){snap=true;draw(0)}},50));

/* ---- Een lopend level overleeft een nieuwe versie van de pagina ---- */
if(App.native){App.test=false}appKlaar(!App.native);
App.bezit().then(()=>App.startReclame()).then(()=>{appKlaar(true);ververs()});App.producten().then(p=>{pakketten=p;toonPakketten()});cloudHaal().then(haalOp);
const hot=self.claude?.hot;
hot?.snapshot?.(()=>mode==='play'||mode==='pause'?{i:L.i,c:objs.length,pts,lvl,left,hx,hz,tel,verlengd,e:objs.flatMap((o,i)=>o.s?[i]:[])}:{});
const start=d=>{$('laad').hidden=true;if(d&&d.i>=0&&d.i<ALLE&&open(d.i)){pre(d.i);if(objs.length===d.c){({pts,lvl,left,hx,hz,tel,verlengd}=d);if(lev.zen)left=Infinity;op=Object.values(tel).reduce((a,n)=>a+n,0);R=RAD[lvl];for(const i of d.e)gone(objs[i]);mode='pause';hudS='';hud();draw(0);toon('paused')}}else kaart();requestAnimationFrame(frame)};
hot?.ready?hot.ready(start):start(hot?.data);
self.slokop={groei:r=>{lvl=Math.max(0,RAD.findIndex((x,i)=>i===9||RAD[i+1]>r));pts=COST[lvl]},maakPrent,prent,ALLES,zetGat:(x,z)=>{hx=x;hz=z;vx=vz=0},kleed,zetSkin:id=>{S.skins[id]=1;S.skin=id;kleed()},zetEffect:id=>{S.skins[id]=1;S.effect=id;fxKies()},get deeltjes(){return fxP.length},get kleuren(){return fxI?fxI.instanceColor.count:0},zeven:v=>{zeven=v},Reclame,ontvang,haalOp,pre,begin,step,draw,kaart,gebruik:k=>aan[k]=10,get objs(){return objs},get lev(){return lev},get pijl(){return pijl.visible?{x:pijl.position.x-hx,z:pijl.position.z-hz,hoek:pijl.rotation.y,sterkte:pijl.children[0].material.opacity}:null},geo,SOORT,naam,get s(){return{mode,pts,lvl,left,klok,R,hx,hz,tel,einde,EDGE,munten:S.munten,avail,dpr,tris:gl.info.render.triangles}},zet:(t)=>left=t};
};
vertaalPagina();
if(T)App.laad().then(o=>{if(App.native)S=o.json?Opslag.lees(o.json,o.toestel):Opslag.lees(bron,o.toestel);boot()});else $('laad').textContent=t('Laden mislukt. Vernieuw de pagina.');
}
