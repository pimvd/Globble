// Tekent alle plaatjes van skins, slokeffecten, landskins en bouwwerken in www/prenten. Draai dit na elke wijziging aan modellen, landen of skins.
// Gebruik: node test/prenten.js [--check]   (--check kijkt alleen of er een bestand ontbreekt)
const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),map=path.join(__dirname,'../www/prenten'),check=process.argv.includes('--check');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{const p=await b.newPage(),fout=[];p.on('pageerror',e=>fout.push(e.message));
 await p.addInitScript(()=>{self.Capacitor={isNativePlatform:()=>true,nativePromise:async(a,m)=>m==='openstaand'?{aankopen:[]}:m==='producten'?{producten:[]}:{json:'',ids:[]}}});await p.goto('file://'+path.join(__dirname,'../www/index.html'));await p.waitForFunction(()=>self.slokop);
 const lijst=await p.evaluate(()=>[...LANDEN.map((_,c)=>['top-'+c,'prenten/top-'+c+'.webp']),...slokop.ALLES.filter(k=>!k.plaatje).map(k=>[k.id,slokop.prent(k)])]),mist=lijst.filter(([,f])=>!fs.existsSync(path.join(map,'..',f)));
 if(check){if(mist.length||fout.length)throw Error('ontbreekt: '+mist.map(m=>m[1])+' '+fout);console.log('prenten ok: '+lijst.length);return}
 fs.mkdirSync(map,{recursive:true});for(const f of fs.readdirSync(map))fs.unlinkSync(path.join(map,f));let n=0;
 for(const[id,f]of lijst){const u=await p.evaluate(id=>slokop.maakPrent(id),id),d=Buffer.from(u.split(',')[1],'base64');n+=d.length;fs.writeFileSync(path.join(map,'..',f),d)}console.log(lijst.length+' plaatjes, '+Math.round(n/1024)+' kB')}finally{await b.close()}})();
