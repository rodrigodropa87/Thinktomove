const {chromium}=require('playwright'),fs=require('fs');(async()=>{fs.mkdirSync('f',{recursive:true});const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'}).catch(()=>chromium.launch());const p=await b.newPage({viewport:{width:540,height:960},deviceScaleFactor:2});
await p.goto('http://localhost:8765/maos/mao.html?m=pf01-88-trinca-flush-river-100');await p.addStyleTag({content:'.z{}'});const t0=Date.now(),L=[];let i=0;
while(Date.now()-t0<90000){const x=await p.evaluate(()=>document.body.innerText.replace(/\s+/g,' '));if(/Hero pensa/.test(x))break;const f=`f/${String(i++).padStart(4,'0')}.jpg`;await p.screenshot({path:f,type:'jpeg',quality:92});L.push([f,(Date.now()-t0)/1000,x])}
fs.writeFileSync('l.json',JSON.stringify(L));console.log(L.length);await b.close()})()
