const {chromium}=require('playwright'),fs=require('fs');(async()=>{const d=__dirname;const b=await chromium.launch();const p=await b.newPage({viewport:{width:540,height:960},deviceScaleFactor:2});
await p.goto('http://localhost:8765/maos/mao.html?m=av03-ato-river-bloqueio');const t0=Date.now(),L=[];let i=0;
while(Date.now()-t0<60000){const x=await p.evaluate(()=>document.body.innerText.replace(/\s+/g,' '));if(/Hero pensa/.test(x))break;const f=`f/${String(i++).padStart(4,'0')}.jpg`;await p.screenshot({path:d+'/'+f,type:'jpeg',quality:92});L.push([f,(Date.now()-t0)/1000,x.replace(/.*Hero \(BB\)/,'').slice(0,90)])}
fs.writeFileSync(d+'/l.json',JSON.stringify(L));await b.close()})()
