import sys,json,re,subprocess,cv2,numpy as np
from PIL import Image,ImageChops,ImageDraw,ImageFont
from voz import monta
k=sys.argv[1];OFF=60 if k=='aa' else 0
A={'aa':(1,[(1.68,3.60,[]),(4.28,4.72,[]),(4.98,6.86,[]),(7.54,10.0,[('LJ folda',.3)]),(10.36,11.4,[('Hero aumenta',.1)]),(11.94,14.4,[('BB paga 2,5',.65)]),
(15.24,17.52,[('Flop: ',0)]),(17.74,19.28,[('BB dá check1',0),('Hero aposta 2,8',.55)]),(19.9,20.48,[]),(20.84,21.9,[]),(22.48,23.26,[('BB paga 2,8',0)]),(23.68,24.94,[('Turn: ',0)]),(25.74,26.16,[('BB dá check2',0)]),(26.7,27.84,[('Hero aposta 8,3',0)]),(28.38,29.22,[]),(31.0,32.12,[('BB paga 8,3',0)]),(32.6,33.68,[('River: ',0)]),(34.14,34.86,[('BB dá check3',0)]),(35.48,36.2,[('Hero aposta 20,8',0)]),(36.68,37.2,[]),(37.44,37.8,[]),(38.82,42.02,[('BB vai ALL-IN',.6)]),(42.62,45.78,[]),(46.22,47.74,[]),(48.2,48.66,[]),(49.08,50.68,[('FIM',.05)]),(51.08,53.36,[]),(53.74,54.84,[]),(55.4,58.46,[])]),
'kk':(3,[(.9,1.68,[]),(2.16,2.84,[]),(3.42,4.2,[]),(4.54,6.78,[]),(7.14,7.86,[]),(8.4,9.04,[('LJ folda',0)]),(9.44,12.24,[('Hero aumenta',.45)]),(12.66,13.7,[('BB paga 2,5',.5)]),(14.28,15.0,[('Flop: ',0)]),(15.32,15.82,[]),(16.16,16.72,[]),(17.16,17.76,[('BB dá check1',0)]),(18.2,19.62,[('Hero aposta 2,8',0)]),(20.02,20.38,[]),(20.68,21.36,[]),(21.9,22.88,[('BB paga 2,8',0)]),(23.32,24.18,[('Turn: ',0)]),(24.58,24.96,[('BB dá check2',0)]),(25.78,28.1,[('Hero aposta 8,3',0)]),(28.64,29.72,[('BB paga 8,3',.1)]),(30.48,33.86,[('River: ',0),('BB dá check3',.8)]),(34.52,37.62,[('Hero aposta 20,8',0),('BB vai ALL-IN',.72)]),(38.74,40.88,[]),(42.32,43.2,[]),(43.42,44.3,[]),(45.04,45.28,[]),(45.88,48.96,[('FIM',.55)]),(49.18,49.84,[]),(50.64,51.48,[]),(52.0,55.06,[]),(55.64,56.62,[])])}[k]
M,D=monta(A[0],A[1],f'{k}/voz1.wav',tail=2.2)
L=json.load(open(f'{k}/l.json'));ORD=['Hero CO com','LJ folda','HJ folda','Hero aumenta','BTN folda','SB folda','BB paga 2,5','Flop: ','BB dá check','Hero aposta 2,8','BB paga 2,8','Turn: ','BB dá check','Hero aposta 8,3','BB paga 8,3','River: ','BB dá check','Hero aposta 20,8','BB vai ALL-IN']
idx=[];i=0;cont=0;names=[]
for o in ORD:
    while o not in L[i][2]:i+=1
    idx.append(i);cont+=o=='BB dá check';names.append(o+str(cont) if o=='BB dá check' else o)
fim=[t for t,m in M if m=='FIM'][0];an={m:t for t,m in M if m!='FIM'};an['Hero CO com']=0.
T=[an.get(n) for n in names];j=[a for a,v in enumerate(T) if v is not None]
for a,b in zip(j,j[1:]):
    for q in range(a+1,b):T[q]=T[a]+(T[b]-T[a])*(q-a)/(b-a)
assert None not in T and all(a<b for a,b in zip(T,T[1:])) and T[-1]<fim,list(zip(names,T))
print(round(D,2),[(n,round(t,1)) for n,t in zip(names,T)],'FIM',round(fim,1))
BG=(7,4,13);F=lambda s,w:ImageFont.truetype(f'/usr/share/fonts/opentype/inter/Inter-{w}.otf',s)
def mk(f,end=False):
    im=ImageChops.offset(Image.open(f).convert('RGB'),0,OFF);box=im.crop((112,1520,968,1645));d=ImageDraw.Draw(im)
    d.rectangle([0,0,1080,312],fill=BG);d.rectangle([0,1488,1080,1920],fill=BG)
    if end:d.text((540,258),'Call ou fold?',font=F(104,'Black'),fill='#e6ff00',anchor='mm')
    else:im.paste(box,(112,186))
    return im
ends=idx[1:]+[len(L)]
p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-i',f'{k}/voz1.wav','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',f'{k}/r1.mp4'],stdin=subprocess.PIPE)
e=mk(L[-1][0].replace('f/',f'{k}/f/'),True).tobytes();c=(-1,None);q=0;kk=idx[0]
for n in range(int(D*30)):
    s=n/30
    if s>=fim:p.stdin.write(e);continue
    while q+1<len(T) and T[q+1]<=s:q+=1;kk=idx[q]
    while kk<ends[q]-1 and L[kk+1][1]-L[idx[q]][1]<=s-T[q]:kk+=1
    if c[0]!=kk:c=(kk,mk(f'{k}/'+L[kk][0]).tobytes())
    p.stdin.write(c[1])
p.stdin.close();p.wait()
im=Image.open(f'{k}/'+L[-1][0]).convert('RGB');ImageChops.offset(im,0,OFF).save(f'{k}/mesa.png')
