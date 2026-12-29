// Controleert het kasboek achter de voortgang: oude gegevens, samenvoegen tussen toestellen en kapotte invoer.
const A=require('assert'),O=require('../www/opslag.js');
const oud=O.lees({munten:347,kracht:{stop:0,reus:5},ster:{'Nederland-1':3},betaald:['9'],geluid:false},'a');A.equal(oud.munten,347);A.equal(oud.kracht.stop,0);A.equal(oud.kracht.reus,5);A.equal(oud.kracht.extra,2);A.equal(oud.geluid,false);A('9'in oud.betaald);
A.equal(O.lees(JSON.parse(JSON.stringify(oud)),'a').munten,347,'opnieuw lezen verandert niets');
const x=O.lees(null,'x'),y=O.lees(null,'y');A.equal(x.munten,100);O.boek(x,'munten',65);O.boek(y,'munten',-60);O.boek(y,'magneet',1);x.betaald.T1=500;y.betaald.T1=500;x.ster['Nederland-1']=2;y.ster['Nederland-1']=3;
const kopie=s=>O.lees(JSON.parse(O.cloud(s)),s.toestel),xy=O.voegToe(kopie(x),y),yx=O.voegToe(kopie(y),x);A.equal(xy.munten,100+65-60+500,'startmunten en betaalde munten tellen één keer');A.equal(O.cloud(xy),O.cloud(yx),'volgorde maakt niet uit');A.equal(O.cloud(O.voegToe(kopie(xy),x)),O.cloud(xy),'nog eens samenvoegen verandert niets');A.equal(xy.kracht.magneet,3);A.equal(xy.ster['Nederland-1'],3);
O.boek(xy,'munten',-9999);A.equal(xy.munten,0,'nooit onder nul');
for(const k of['x',5,[],{v:2,boek:{a:null,b:{munten:'x'}},ster:{q:'z'},betaald:null},{kracht:null,ster:[]}])A(Number.isFinite(O.lees(k,'a').munten));
const nieuw=O.lees(JSON.parse(JSON.stringify(x)),'nieuwe-iphone');O.boek(nieuw,'munten',10);A.equal(nieuw.munten,x.munten+10);A.deepEqual(nieuw.boek.x,x.boek.x,'reservekopie op nieuw toestel krijgt een eigen kasboek');
console.log('opslag ok');
