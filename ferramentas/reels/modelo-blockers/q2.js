const {chromium}=require('playwright'),fs=require('fs'),cp=require('child_process');(async()=>{const k=process.argv[2];const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto(`file:///home/claude/w/${k}/p2.html`);await p.evaluate(()=>document.fonts.ready);const ts=JSON.parse(fs.readFileSync(k+'/times.json'));
const q=cp.spawn('ffmpeg',`-y -v error -f image2pipe -c:v mjpeg -r 30 -i - -i ${k}/voz2.wav -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart ${k}/r2.mp4`.split(' '),{stdio:['pipe','inherit','inherit']});let h,s;
for(const t of ts){const n=await p.evaluate(t=>{at(t);return document.body.innerHTML},t);if(n!==h){h=n;s=await p.screenshot({type:'jpeg',quality:94})}if(!q.stdin.write(s))await new Promise(r=>q.stdin.once('drain',r))}
q.stdin.end();await new Promise(r=>q.on('close',r));await b.close()})()
