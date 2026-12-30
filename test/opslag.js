// Controleert het kasboek achter de voortgang: oude gegevens, samenvoegen tussen toestellen en kapotte invoer.
const A=require('assert'),O=require('../www/opslag.js');
const oud=O.lees({munten:347,kracht:{stop:0,reus:5},ster:{'Nederland-1':3},betaald:['9'],geluid:false},'a');A.equal(oud.munten,347);A.equal(oud.kracht.stop,0);A.equal(oud.kracht.reus,5);A.equal(oud.kracht.extra,2);A.equal(oud.geluid,false);A('9'in oud.betaald);
A.equal(O.lees(JSON.parse(JSON.stringify(oud)),'a').munten,347,'opnieuw lezen verandert niets');
const x=O.lees(null,'x'),y=O.lees(null,'y');A.equal(x.munten,100);O.boek(x,'munten',65);O.boek(y,'munten',-60);O.boek(y,'magneet',1);x.betaald.T1=500;y.betaald.T1=500;x.ster['Nederland-1']=2;y.ster['Nederland-1']=3;
const kopie=s=>O.lees(JSON.parse(O.cloud(s)),s.toestel),xy=O.voegToe(kopie(x),y),yx=O.voegToe(kopie(y),x);A.equal(xy.munten,100+65-60+500,'startmunten en betaalde munten tellen één keer');A.equal(O.cloud(xy),O.cloud(yx),'volgorde maakt niet uit');A.equal(O.cloud(O.voegToe(kopie(xy),x)),O.cloud(xy),'nog eens samenvoegen verandert niets');A.equal(xy.kracht.magneet,3);A.equal(xy.ster['Nederland-1'],3);
O.boek(xy,'munten',-9999);A.equal(xy.munten,0,'nooit onder nul');
for(const k of['x',5,[],{v:2,boek:{a:null,b:{munten:'x'}},ster:{q:'z'},betaald:null},{kracht:null,ster:[]}])A(Number.isFinite(O.lees(k,'a').munten));
const nieuw=O.lees(JSON.parse(JSON.stringify(x)),'nieuwe-iphone');O.boek(nieuw,'munten',10);A.equal(nieuw.munten,x.munten+10);A.deepEqual(nieuw.boek.x,x.boek.x,'reservekopie op nieuw toestel krijgt een eigen kasboek');
// vrijspelen: pas met genoeg munten, en één keer
{const S=O.lees(null,'a');O.boek(S,'munten',O.VRIJ-101);A(!O.speelVrij(S),'één munt te weinig');O.boek(S,'munten',51);const T=O.lees(null,'b');A(O.speelVrij(S));A.equal(S.munten,50);A(!O.speelVrij(S));O.voegToe(T,S);A(O.vrij(T),'geldt via iCloud ook op ander toestel');A.deepEqual(Object.keys(S.kracht),['groter','extra','stop','magneet','reus'])}
// skins
{const S=O.lees(null,'a'),k={id:'kaas',prijs:150},g={id:'klassiek',prijs:0};A(O.heeftSkin(S,g));A(!O.koopSkin(S,k),'te weinig munten');O.boek(S,'munten',100);A(O.koopSkin(S,k));A.equal(S.munten,50);A(!O.koopSkin(S,k),'niet twee keer betalen');S.skin='kaas';A.equal(O.lees(JSON.parse(JSON.stringify(S)),'a').skin,'kaas');const T=O.voegToe(O.lees(null,'b'),O.lees(JSON.parse(O.cloud(S)),'x'));A(O.heeftSkin(T,k));A.equal(T.skin,'klassiek');A.equal(O.lees({v:2,skin:'draak'},'a').skin,'klassiek','niet gekocht')}
// startpakket en power-uppakket
{const S=O.lees(null,'a'),T=O.lees(null,'b'),d={id:'diamant',prijs:0,pakket:true};A(!O.heeftSkin(S,d));A(!O.koopSkin(S,d),'niet los te krijgen');A(O.geefStart(S));A(!O.geefStart(S));O.geefStart(T);O.voegToe(S,T);A.equal(S.munten,1100,'op twee toestellen telt het één keer');A.equal(S.kracht.reus,5);A.equal(O.vrij(S),false);A(O.heeftSkin(S,d));A(O.koopPak(S));A.equal(S.munten,200);A.equal(S.kracht.stop,10);A(!O.koopPak(S))
 const l={id:'land-X',naam:'X',land:0,prijs:0};for(let i=1;i<=10;i++)S.ster['X-'+i]=3;A(O.heeftSkin(S,l));S.ster['X-4']=2;A(!O.heeftSkin(S,l));A(!O.koopSkin(S,l))}
// vragen om een beoordeling
{const D=864e5,t0=1.8e12;let S=O.lees(null,'a');A.deepEqual([3,3,3,1,3,3].map(n=>O.magVragen(S,n,t0)),[false,false,false,false,true,false],'na 4 levels, maar niet na een krappe winst');
 for(let i=0;i<20;i++)A(!O.magVragen(S,3,t0+30*D),'niet binnen 60 dagen');A(O.magVragen(S,3,t0+61*D));A.deepEqual(O.lees(JSON.parse(JSON.stringify(S)),'a').vraag,S.vraag);
 S=O.lees(null,'b');A(!O.magVragen(S,3,t0));A(O.magVragen(S,3,t0+3*D),'na 3 dagen al bij het tweede level');A(!O.cloud(S).includes('vraag'))}
// dagelijks cadeau
{const S=O.lees(null,'a'),d=(m,x,u=12)=>new Date(2027,m-1,x,u);A.equal(O.pakCadeau(S,1,d(1,1)).munten,20);A.equal(S.munten,120);A.equal(O.pakCadeau(S,1,d(1,1,23)),null,'één per dag');A.equal(O.pakCadeau(S,2,d(1,2,0)).munten,50,'dubbel');A.equal(O.pakCadeau(S,1,d(1,9)).munten,30,'overslaan kost niets');
 for(const x of[10,11,12])O.pakCadeau(S,1,d(1,x));const w=O.pakCadeau(S,1,d(1,13));A.deepEqual(w,{munten:60,reus:1});A.equal(S.kracht.reus,3);A.equal(O.pakCadeau(S,1,d(1,14)).munten,20,'begint opnieuw');
 const T=O.lees(null,'b');O.pakCadeau(T,1,d(1,14));O.voegToe(T,S);A.equal(T.cadeau.n,8);A(!O.cadeauKlaar(T,d(1,14)),'op ander toestel al gepakt');
 const F=O.lees({v:2,cadeau:{n:1,dag:'2030-01-01'}},'c');A(O.cadeauKlaar(F,d(1,14)),'verkeerde klok blokkeert niet');const oudeWolk=O.lees(JSON.parse(O.cloud(F)),'c');O.pakCadeau(F,1,d(1,14));O.voegToe(F,oudeWolk);A(!O.cadeauKlaar(F,d(1,14)),'en geeft geen eindeloze cadeaus')}
console.log('opslag ok');
