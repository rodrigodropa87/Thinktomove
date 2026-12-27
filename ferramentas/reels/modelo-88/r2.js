const {chromium}=require('playwright'),fs=require('fs'),cp=require('child_process');(async()=>{const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'}).catch(()=>chromium.launch());const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file:///home/claude/w/p.html');await p.evaluate(()=>document.fonts.ready);
const q=cp.spawn('ffmpeg','-y -v error -f image2pipe -c:v mjpeg -r 30 -i - -an -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p r2v.mp4'.split(' '),{stdio:['pipe','inherit','inherit']});let h,s;
for(let i=0;i<44.5*30;i++){const n=await p.evaluate(t=>{at(t);return document.body.innerHTML},Math.min(i/30,42.99));if(n!==h){h=n;s=await p.screenshot({type:'jpeg',quality:94})}if(!q.stdin.write(s))await new Promise(r=>q.stdin.once('drain',r))}
q.stdin.end();await new Promise(r=>q.on('close',r));await b.close()})()
