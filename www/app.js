// Verbinding met de iPhone-app (map native/). Op een gewone website valt alles terug op testreclame en browseropslag.
const App=(()=>{
const C=self.Capacitor,native=!!(C&&C.isNativePlatform&&C.isNativePlatform()&&C.nativePromise);
const roep=(m,o={})=>C.nativePromise('GlobbleNative',m,o);
const tik=(s,o)=>{if(native)C.nativePromise('Haptics',s,o).catch(()=>{})};
// muntpakketten: moeten gelijk zijn aan AppStore/iap.json
const PAKKET={'com.pvd.globble.munten.klein':500,'com.pvd.globble.munten.midden':1500,'com.pvd.globble.munten.groot':4000};
let vorige=0;
return{native,PAKKET,test:!native&&location.hostname!=='vandijkcloud.nl',privacyKnop:false,
 tik:s=>{const n=performance.now();if(n-vorige>70){vorige=n;tik('impact',{style:s})}},juich:()=>tik('notification',{type:'SUCCESS'}),
 laad:async()=>{if(!native)return{};const r=await roep('laad').catch(()=>({}));let json=null;try{json=JSON.parse(r.json||'null')}catch(e){}return{json,toestel:r.toestel}},
 // undefined: iCloud niet bereikbaar, null: nog leeg
 cloudLaad:async()=>{try{const j=(await roep('cloudLaad')).json;return j?JSON.parse(j):null}catch(e){return undefined}},cloudBewaar:json=>roep('cloudBewaar',{json}).catch(()=>{}),
 beoordeel:()=>{if(native)roep('beoordeel').catch(()=>{})},
 bewaar:json=>native?roep('bewaar',{json}):Promise.resolve(),
 async startReclame(){if(!native)return;try{const r=await roep('startReclame');this.test=r.test;this.privacyKnop=r.privacyKnop}catch(e){}},
 // geeft true als het filmpje is afgekeken, false als het te vroeg dicht ging; gooit een fout als er geen filmpje is
 beloning:async()=>(await roep('beloning')).verdiend,
 privacyKeuze:()=>roep('privacyKeuze').catch(()=>{}),
 producten:async()=>{if(!native)return[];try{return(await roep('producten',{ids:Object.keys(PAKKET)})).producten.filter(p=>PAKKET[p.id]).sort((a,b)=>PAKKET[a.id]-PAKKET[b.id])}catch(e){return[]}},
 koop:id=>roep('koop',{id}),openstaand:async()=>native?(await roep('openstaand')).aankopen:[],afronden:transactie=>roep('afronden',{transactie})}})();
