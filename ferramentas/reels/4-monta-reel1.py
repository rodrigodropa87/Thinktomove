import json,subprocess,numpy as np,soundfile as sf
from PIL import Image,ImageDraw,ImageFont
L=json.load(open('l.json'));SP=1.12
def fi(txt,n=1):
    k=[i for i,l in enumerate(L) if txt in l[2] and (i==0 or txt not in L[i-1][2])];return k[n-1]
x,sr=sf.read('../a/d48.wav',dtype='float32')
if x.ndim>1:x=x[:,0]
# (inicio, fim, pausa antes, [(evento, quando 0-1 na fala)])
C=[(1.2,5.44,.3,[]),(6.02,7.46,.25,[]),(8.18,9.06,.2,[]),(9.6,10.82,.15,[]),(11.4,12.64,.35,[]),(13.44,14.6,.2,[]),
(15.16,16.98,.2,[('LJ folda',0),('HJ folda',.35),('CO folda',.7)]),(19.08,20.48,.3,[]),(20.98,21.7,.25,[]),(21.94,23.4,.12,[('BTN aumenta',.5)]),
(25.58,27.86,.4,[('SB folda',0)]),(28.14,29.72,.15,[]),(30.96,31.96,.25,[('Hero paga 2,5',.3)]),
(36.98,38.5,.25,[('Flop:',0)]),(39.4,40.32,.35,[('Hero dá check',.2)]),(42.84,43.44,.35,[]),(43.78,44.86,.12,[('BTN aposta 2 bb',0)]),(45.48,47.05,.25,[]),
(47.64,49.02,.9,[('Hero paga 2 bb',-.8),('Turn:',0)]),(49.8,50.64,.3,[]),(50.88,52.1,.12,[('Hero dá check2',.3)]),(52.7,54.9,.35,[('BTN aposta 6,5',.3)]),
(56.58,58.08,.5,[('Hero paga 6,5',0),('River:',.4)]),(61.54,63.52,1.1,[('Hero dá check3',-.25),('BTN aposta 22,5',.35)]),
(65.88,68.98,1.0,[('FIM',.55)])]
out=[];t=0;EV=[(fi('Hero BB com'),0.)]
for a,b,g,ev in C:
    g=.25 if t==0 else (.16 if g>=.5 else .03);t+=g;out.append(np.zeros(int(g*sr),'f'))
    p0=max(0,a-.07);p1=b+(.0 if b==63.52 else .1);c=x[int(p0*sr):int(p1*sr)].copy();f=int(.02*sr);c[:f]*=np.linspace(0,1,f);c[-f:]*=np.linspace(1,0,f)
    sf.write('t.wav',c,sr);subprocess.run(['ffmpeg','-y','-loglevel','error','-i','t.wav','-af',f'atempo={SP}','t2.wav'],check=True);c,_=sf.read('t2.wav',dtype='float32');d=len(c)/sr
    for n,w in ev:
        tt=t+(w if w<0 else w*d)
        if n=='FIM':EV.append((-1,tt));continue
        k=int(n[-1]) if n[:-1]=='Hero dá check' else 1
        EV.append((fi(n.rstrip('23') if n.startswith('Hero dá check') else n,k),tt))
    out.append(c);t+=d
t+=2.6;out.append(np.zeros(int(2.6*sr),'f'));sf.write('voz.wav',np.concatenate(out),sr)
print('total',round(t,2));print([(L[i][2][:0]+(L[i][0] if i>=0 else 'FIM'),round(w,1)) for i,w in EV]);assert all(EV[i][1]<EV[i+1][1] for i in range(len(EV)-1))
F=lambda s,w:ImageFont.truetype(f'/usr/share/fonts/opentype/inter/Inter-{w}.otf',s)
def capa(im): 
    d=ImageDraw.Draw(im);d.rectangle([0,1650,1080,1920],fill='#07040d');return im
end=Image.open(L[-1][0]).convert('RGB');d=ImageDraw.Draw(end);d.rectangle([0,1490,1080,1920],fill='#07040d')
d.text((540,1570),'Call ou fold?',font=F(96,'Black'),fill='#e6ff00',anchor='mm');d.text((540,1665),'Responda nos comentários.',font=F(44,'Bold'),fill='white',anchor='mm');d.text((540,1725),'Resposta no próximo reel.',font=F(38,'SemiBold'),fill='#c77dff',anchor='mm')
p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-i','voz.wav','-af','highpass=f=90,equalizer=f=280:t=q:w=1:g=-2.5,equalizer=f=3500:t=q:w=1:g=1.5,highshelf=f=7000:g=3,acompressor=threshold=-22dB:ratio=3:attack=8:release=120,loudnorm=I=-14:TP=-1.5:LRA=7,aresample=48000','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','/tmp/claude-0/s/157395457662/scratchpad/r1/v2.mp4'],stdin=subprocess.PIPE)
st=sorted(i for i,_ in EV if i>=0);allst=[i for i in range(1,len(L)) if L[i][2]!=L[i-1][2]]
cache={}
for n in range(int(t*30)):
    s=n/30;i,w=[e for e in EV if e[1]<=s+1e-6][-1]
    if i<0:im=end
    else:
        lim=min([a for a in allst if a>i] or [len(L)])-1
        k=i
        while k<lim and L[k+1][1]-L[i][1]<=s-w:k+=1
        if k not in cache:cache={k:capa(Image.open(L[k][0]).convert('RGB'))}
        im=cache[k]
    p.stdin.write(im.tobytes())
p.stdin.close();p.wait()
