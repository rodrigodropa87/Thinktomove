import base64,io,os
from playwright.sync_api import sync_playwright
from PIL import Image
from titulos import G
P='/home/claude/repo/site/pirata2027/'; os.makedirs(P+'pecas',exist_ok=True); os.makedirs(P+'capas',exist_ok=True)
al="ch cs rp ma ca bt cl pt".split()
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]); er=[]
    def pg(w,h):
        g=b.new_page(viewport=dict(width=w,height=h)); g.on("pageerror",lambda e:er.append(str(e)))
        g.set_content(f'<style>canvas{{width:100%;height:100%;display:block}}</style><body style="margin:0;background:#14282d"><div id=p style="width:{w}px;height:{h}px"></div>'); g.add_script_tag(path='provador.js'); g.evaluate('()=>{window.S=OUT.provador(document.getElementById("p"))}'); return g
    a,c=pg(240,240),pg(400,496)
    nomes=c.evaluate('()=>OUT.GUERRAS')
    for i,x in enumerate(G):
        sp=Image.new('RGBA',(1280,320))
        for y,k in enumerate('mf'):
            for j,q in enumerate(al):
                u=a.evaluate('([g,c,k])=>{S.mostra({g,corte:c,uso:[],so:k,ang:k==="cs"?3.45:.35,ja:true});return S.foto()}',[i,k,q]); im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA')
                t=im.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox(); s=int(max(t[2]-t[0],t[3]-t[1])*1.1); X,Y=(t[0]+t[2])//2,(t[1]+t[3])//2
                sp.paste(im.crop((X-s//2,Y-s//2,X-s//2+s,Y-s//2+s)).resize((160,160),Image.LANCZOS),(160*j,160*y))
        sp.save(P+f'pecas/{x["s"]}.webp',quality=84)
        im=Image.new('RGB',(800,496))
        for y,k in enumerate('mf'):
            c.evaluate('([g,c,a])=>S.mostra({g,corte:c,uso:a,ang:.35,ja:true})',[i,k,al]); c.wait_for_timeout(50); im.paste(Image.open(io.BytesIO(c.screenshot())).convert('RGB'),(400*y,0))
        im.save(P+f'capas/{x["s"]}.webp',quality=82)
    print(er[:3],len(nomes)); b.close()
import json; json.dump(nomes,open('nomes.json','w'),ensure_ascii=False)
