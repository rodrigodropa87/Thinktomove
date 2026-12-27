import json,sys
d=sys.argv[1]
s=open('r1o.py').read().replace('Hero BTN com','Hero CO com').replace('SB folda|Hero aumenta','SB folda|BTN folda|Hero aumenta').replace("|CO folda","").replace("'CO folda':.8,","'BTN folda':.8,")
s=s.replace("im=Image.open(f).convert('RGB');","im=ImageChops.offset(Image.open(f).convert('RGB'),0,60);").replace("im=Image.open(L[-1][0]).convert('RGB');im.save","im=ImageChops.offset(Image.open(L[-1][0]).convert('RGB'),0,60);im.save")
s=s.replace("0,0,1080,328","0,0,1080,312").replace("im.paste(box,(112,205))","im.paste(box,(112,186))").replace("(540,268)","(540,258)")
open(d+'/r1.py','w').write(s)
h=open('p.html').read()  # 88
def r(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a);h=h.replace(a,b)
C={'aa':dict(res='FOLD',sub='Com ases. Três apostas e larga.',cards=[('A','♥','#d11a2a'),('A','♣','#15803d')],lose='mãos melhores',win='mãos piores',n=(73,27),eq='26,8%',L=[['QJ',55,['QJs','QJo']],['J7s',11,['J7s']],['77',7,['77']]],W=[['97s',15,['97s']],['87s',6,['87s']],['Jx',6,['J8s','J9s','JTs','JTo']]],bl='Não tenho Q nem J:<br><span class=y>não bloqueio o QJ</span>',ev='O call perde <span class=L>12 bb</span> em média.',bx=('97s · 87s<br>valete pior','QJ · J7s · 77'),cls='L',ctop='dois pares e trinca'),
'kk':dict(res='CALL',sub='Um par só. E paga.',cards=[('K','♥','#d11a2a'),('K','♣','#15803d')],lose='mãos melhores',win='mãos piores',n=(61,39),eq='39,4%',L=[['TT',41,['TT']],['KJ',20,['KJs','KJo']]],W=[['JT',34,['JTs','JTo']],['KQ',5,['KQo']]],bl='Meus dois reis <span class=y>bloqueiam o KJ</span>,<br>que fez sequência',ev='O call ganha <span class=W>13 bb</span> em média.',bx=('JT · KQ','TT · KJ'),cls='W',ctop='')}[d]
r('font-size:104px">FOLD',f'font-size:104px">{C["res"]}');r('De trinca. E não é nem perto.',C['sub']);r('font-size:150px">FOLD',f'font-size:150px">{C["res"]}')
r('30,5 bb','27,7 bb');r('<b>15 bb</b>','<b>20,8 bb</b>');r('<b>85 bb</b>','<b>86,4 bb</b>');r('<b>70 bb</b>','<b>65,6 bb</b>');r('70 ÷ 200,5 =','65,6 ÷ 200,5 =');r('font-size:200px">34,9%','font-size:200px">32,7%');r('34,9%</b>','32,7%</b>')
r('</span> flushes','</span>');r('</span> blefes','</span>');r('De cada 100 all-ins, perco para','De cada 100 all-ins dele, perco');r('De cada 100 all-ins, ganho de','De cada 100 all-ins dele, ganho')
i=h.index('<div id=bl');j=h.index('<div id=vl>');h=h[:i]+f'<div id=bl class=c style="position:absolute;top:1310px;left:60px;width:960px"><div style="font-size:46px;font-weight:700;line-height:1.35">{C["bl"]}</div>'+h[j:]
i=h.index('<span class=k');j=h.index('</div>',i);h=h[:i]+''.join(f'<span class=k style="color:{c}">{a}<br>{n}&#xFE0E;</span>' for a,n,c in C['cards'])+h[j:]
p,g=C['n'];r('width:24%">21%',f'width:{g}%">{"" if g>30 else ""}{g}%');r('width:76%">perco 79%',f'width:{p}%">perco {p}%')
r('A5o<br>98o',C['bx'][0]);r('flush de ás<br>flush de dama',C['bx'][1]);r('<b class=L>21,4%',f'<b class={C["cls"]}>{C["eq"]}');r('O call perde <span class=L>27 bb</span> em média.',C['ev'])
i=h.index('G={');j=h.index(';\nconst $=')
G={k:[1,w] for w in 'LW' for x in C[w] for k in x[2]}
h=h[:i]+'G='+json.dumps(G)+',L='+json.dumps(C['L'])+',W='+json.dumps(C['W'])+h[j:]
assert sum(x[1] for x in C['L'])==p and sum(x[1] for x in C['W'])==g
h=h.replace('#t4{grid-template-columns:repeat(2,1fr)}#t3 div:nth-child(n+7){font-size:36px;padding-top:24px}',f'#t3{{grid-template-columns:repeat({len(C["L"])},1fr)!important}}#t4{{grid-template-columns:repeat({len(C["W"])},1fr)}}')
open(d+'/p.html','w').write(h)
open(d+'/r2.js','w').write(open('r2.js').read().replace('/home/claude/w/p.html',f'/home/claude/w/{d}/p.html'))
