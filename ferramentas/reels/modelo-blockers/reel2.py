import sys,json,subprocess,numpy as np
from voz import monta
k=sys.argv[1]
def mc(s,c):return f'<i style="color:{c}">{s[:-1]}<br>{s[-1]}&#xFE0E;</i>'
CO={'♠':'#111','♥':'#d11a2a','♦':'#1d4ed8','♣':'#15803d'}
def cb(a,b,x):return f'<span class=bk>{mc(a,CO[a[-1]])}{mc(b,CO[b[-1]])}'+('<u></u>' if x else '')+'</span>'
h=open(f'{k}/p.html').read()
def r(a,b):
    global h
    assert h.count(a)==1,(h.count(a),a);h=h.replace(a,b)
css='.cb{display:grid;gap:12px 0;justify-content:center;margin-top:14px}.bk{margin:0 7px}.bk i{width:52px;font-size:27px;padding:5px 0;border-radius:8px}.bk u{top:32px;height:7px}'
h=h.replace('</style>',css+'</style>',1)
if k=='kk':
    c=[('K'+s,'J'+t,s in '♥♣') for s in '♥♣♠♦' for t in '♠♥♦♣'];assert sum(not x[2] for x in c)==8
    t='<div style="font-size:42px;font-weight:700">Meus dois reis cortam o KJ: <span class=y>16 → 8 combos</span></div>'
else:
    c=[('Q'+s,'J'+t,False) for s in '♠♥♦' for t in '♥♦♣'];assert len(c)==9
    t='<div style="font-size:42px;font-weight:700">Meus ases não cortam o QJ: <span class=y>9 de 9 combos</span></div>'
n=8 if k=='kk' else 5
i=h.index('<div id=bl');j=h.index('<div id=vl>')
h=h[:i]+f'<div id=bl class=c style="position:absolute;top:1296px;left:20px;width:1040px">{t}<div class=cb style="grid-template-columns:repeat({n},auto)">'+''.join(cb(*x) for x in c)+'</div>'+h[j:]
r('t>=26.6+i*.45?1:0','cl((t-26.6-i*.3)/.2)')
if k=='kk':
    r('<h1 class=y style="font-size:104px">CALL</h1>','<h1 id=tt class=y style="font-size:104px">Blockers</h1>');r('Um par só. E paga.','<span id=ts>O que a sua mão tira do range dele</span>')
    r("$('eq').style","{const C=t>=2.5;$('tt').textContent=C?'CALL':'Blockers';$('ts').textContent=C?'Um par só. E paga.':'O que a sua mão tira do range dele'}$('eq').style")
r('<br>Conferido no solver, do flop ao river.','')if '<br>Conferido no solver, do flop ao river.' in h else 0
open(f'{k}/p2.html','w').write(h)
A={'aa':(2,[(1.16,1.96,[]),(2.76,5.94,[]),(6.58,7.38,[]),(7.64,9.5,[(4.95,.55),(5.5,.75)]),(9.92,13.42,[(8.3,.45),(8.9,.7)]),(14.5,16.66,[(12.45,-.04),(12.8,.2)]),(16.9,18.58,[(16.3,.7)]),(19.24,21.0,[(20.95,-.04),(21.3,.15),(24.6,1)]),(21.36,22.1,[]),(22.72,25.46,[]),(25.94,26.84,[(25.2,.95)]),(27.48,30.52,[(25.8,.2)]),(31.22,34.12,[(32.4,-.04),(33.0,.2)]),(34.58,36.98,[(36.95,0),(37.5,.25)]),(40.22,45.44,[]),(46.16,49.7,[(39.4,0),(40.1,.2)]),(50.18,52.46,[]),(53.2,53.98,[]),(54.52,55.3,[]),(56.68,57.28,[]),(58.04,59.0,[])]),
'kk':(4,[(1.2,2.1,[]),(2.84,3.16,[]),(3.38,3.9,[]),(4.3,6.7,[]),(7.18,8.5,[]),(8.72,10.46,[]),(10.96,13.68,[(2.0,.98)]),(14.3,16.18,[(2.5,.03)]),(16.94,18.08,[]),(18.3,19.9,[(4.9,.97)]),(20.26,23.58,[(5.5,.05),(8.25,.4),(8.9,.6)]),(24.3,25.52,[(12.45,-.04),(12.8,.2)]),(26.24,28.26,[(16.3,.7)]),(28.84,31.38,[(20.95,-.03),(21.3,.08),(24.6,.55)]),(31.84,33.1,[(25.2,.1),(25.8,.4),(26.55,.95)]),(33.46,36.2,[(29.2,.8)]),(36.8,38.5,[]),(38.92,40.02,[]),(40.68,41.82,[(32.4,-.04),(33.0,.4)]),(42.12,44.34,[]),(45.76,49.26,[(36.95,.2),(37.5,.35)]),(49.64,50.68,[]),(51.12,52.94,[]),(53.5,55.54,[]),(56.28,58.48,[(39.4,0),(40.1,.25)]),(58.96,60.36,[]),(60.94,61.48,[]),(61.78,63.0,[])])}[k]
M,D=monta(A[0],A[1],f'{k}/voz2.wav',tail=2.0)
K=[(0,0)]+sorted((t,m) for t,m in M)+[(D,42)]
assert all(a[0]<b[0] and a[1]<b[1] for a,b in zip(K,K[1:])),K
x=np.arange(int(D*30))/30;json.dump(list(map(float,np.interp(x,*zip(*K)))),open(f'{k}/times.json','w'));print(k,round(D,2),[(round(a,1),b) for a,b in K])
