const {chromium}=require('playwright'),fs=require('fs');(async()=>{const m=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+__dirname+'/p.html');await p.evaluate(()=>document.fonts.ready);fs.mkdirSync(m,{recursive:true});
const ts=JSON.parse(fs.readFileSync(__dirname+'/times.json'));let last,prev;
for(let i=0;i<ts.length;i++){await p.evaluate(t=>at(t),ts[i]);await p.screenshot({path:`${m}/${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:93})}await b.close()})()
