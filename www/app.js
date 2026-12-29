// Verbinding met de iPhone-app (map native/). Op een gewone website valt alles terug op testreclame en browseropslag.
const App=(()=>{
const C=self.Capacitor,native=!!(C&&C.isNativePlatform&&C.isNativePlatform()&&C.nativePromise);
const roep=(m,o={})=>C.nativePromise('GlobbleNative',m,o);
const tik=(s,o)=>{if(native)C.nativePromise('Haptics',s,o).catch(()=>{})};
// muntpakketten: moeten gelijk zijn aan AppStore/iap.json
const PAKKET={'com.pvd.globble.munten.klein':500,'com.pvd.globble.munten.midden':1500,'com.pvd.globble.munten.groot':4000};
return{native,PAKKET,test:!native,privacyKnop:false,
 tik:s=>tik('impact',{style:s}),juich:()=>tik('notification',{type:'SUCCESS'}),
 laad:async()=>{if(!native)return null;try{return JSON.parse((await roep('laad')).json||'null')}catch(e){return null}},
 bewaar:json=>native?roep('bewaar',{json}):Promise.resolve(),
 async startReclame(){if(!native)return;try{const r=await roep('startReclame');this.test=r.test;this.privacyKnop=r.privacyKnop}catch(e){}},
 // geeft true als het filmpje is afgekeken, false als het te vroeg dicht ging; gooit een fout als er geen filmpje is
 beloning:async()=>(await roep('beloning')).verdiend,
 privacyKeuze:()=>roep('privacyKeuze').catch(()=>{}),
 producten:async()=>{if(!native)return[];try{return(await roep('producten',{ids:Object.keys(PAKKET)})).producten.filter(p=>PAKKET[p.id]).sort((a,b)=>PAKKET[a.id]-PAKKET[b.id])}catch(e){return[]}},
 koop:id=>roep('koop',{id}),openstaand:async()=>native?(await roep('openstaand')).aankopen:[],afronden:transactie=>roep('afronden',{transactie})}})();
