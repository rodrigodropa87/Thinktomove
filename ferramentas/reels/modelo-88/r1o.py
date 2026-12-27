import json,subprocess
from PIL import Image,ImageChops,ImageDraw,ImageFont
L=json.load(open('l.json'));import re
def act(x):
    if 'Carregando' in x:return None
    m=re.findall(r'(Hero BTN com|LJ folda|HJ folda|CO folda|SB folda|Hero aumenta|BB paga [\d,]+|Hero aposta [\d,]+|BB dá check|Flop: |Turn: |River: |BB vai ALL-IN)',x);return m[-1] if m else None
D={'Hero BTN com':2.6,'LJ folda':.8,'HJ folda':.8,'CO folda':.8,'SB folda':.9,'Hero aumenta':2.2,'BB paga 2,5':1.6,'Flop: ':3,'BB dá check':1.3,'Turn: ':2.6,'River: ':2.8,'BB vai ALL-IN':4.2}
ev=[];
for i,(f,t,x) in enumerate(L):
    a=act(x)
    if a and (not ev or ev[-1][0]!=a): ev.append([a,i])
ev=[e+[(ev[k+1][1] if k+1<len(ev) else len(L))-1] for k,e in enumerate(ev)]
# o quadro em que o Hero ja esta "pensando" fica de fora: corta no ultimo quadro do all-in
BG=(7,4,13)
F=lambda s,w:ImageFont.truetype(f'/usr/share/fonts/opentype/inter/Inter-{w}.otf',s)
def mk(f,end=False):
    im=Image.open(f).convert('RGB');box=im.crop((112,1520,968,1645));d=ImageDraw.Draw(im)
    d.rectangle([0,0,1080,328],fill=BG);d.rectangle([0,1488,1080,1920],fill=BG)
    if end:d.text((540,268),'Call ou fold?',font=F(104,'Black'),fill='#e6ff00',anchor='mm')
    else:im.paste(box,(112,205))
    return im
p=subprocess.Popen('ffmpeg -y -v error -f rawvideo -pix_fmt rgb24 -s 1080x1920 -r 30 -i - -an -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p r1v.mp4'.split(),stdin=subprocess.PIPE)
n=0
for a,i,j in ev:
    d=D.get(a,2.2 if 'aposta' in a else 1.6);N=round(d*30);k=i;c=(-1,None)
    for q in range(N):
        while k<j and L[k+1][1]-L[i][1]<=q/30:k+=1
        if c[0]!=k:c=(k,mk(L[k][0]).tobytes())
        p.stdin.write(c[1]);n+=1
b=mk(L[ev[-1][2]][0],True).tobytes()
for q in range(7*30):p.stdin.write(b);n+=1
p.stdin.close();p.wait();print(n/30,[e[0] for e in ev])
im=Image.open(L[-1][0]).convert('RGB');im.save('mesa.png')
