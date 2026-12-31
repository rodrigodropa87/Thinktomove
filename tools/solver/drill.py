import json,glob,os,random,collections,sys,hashlib
from conv import *
from conta_f import faixa
OUT=os.environ.get("TTM_OUT","/home/claude/repo/site/maos"); SIM={0:3,1:2,2:1,3:0}  # naipe do solver -> naipe do site
cs=lambda c:(c>>2)*4+SIM[c&3]
ch=lambda c:chr(48+cs(c))
POS={2:["SB","BB"],3:["BTN","SB","BB"],4:["CO","BTN","SB","BB"],5:["HJ","CO","BTN","SB","BB"],6:["LJ","HJ","CO","BTN","SB","BB"],7:["MP","LJ","HJ","CO","BTN","SB","BB"],8:["UTG+1","MP","LJ","HJ","CO","BTN","SB","BB"],9:["UTG","UTG+1","MP","LJ","HJ","CO","BTN","SB","BB"]}
def h01(*a): return int(hashlib.md5(repr(a).encode()).hexdigest()[:8],16)/2**32
def conjunto(opp):
    """combos inteiros, na mesma quantidade do range do solver; quem sai numa rua não volta"""
    W=sum(o[2] for o in opp); k=max(1,min(14/max(W,.1),1/max(o[2] for o in opp)))
    return [o for o in opp if h01(o[0],o[1])<o[2]*k] or [max(opp,key=lambda o:o[2])]
br=lambda x:("%.1f"%x).replace(".",",").replace(",0","")
def pcr(F): return round(100*sum((6 if len(k)==2 else 4 if k[2]=="s" else 12)*w for k,w in F.items())/1326)
def pre(c,h,v,cl,F,FO):
    """perguntas de pré-flop: faixa de referência"""
    Q=[]; op,ab,tb=c["op"],c["ab"],c["tb"]; an=1 if c["ante"] else 0; S=c["S"]; nota="Pré-flop: faixa de referência da ThinktoMove, não é conta de solver. Do flop em diante, tudo é solver."
    lim=sorted((k for k,w in F.items() if w>=.4),key=lambda k:-w_(k))
    n=pcr(F); pote=1.5+an; p1=pote+ab-(.5 if op=="SB" else 0)
    if c["n"]==2 and op==h:
        q=n; go=ab-.5
        Q.append(dict(rua="Pré-flop",pergunta=f"Heads-up. Você é o small e o botão: joga em posição depois do flop.\nVocê tem {cl}, com {S} bb.\nPote de {br(pote)} bb.\nO que você faz?",opcoes=[
          ["Foldar: só joga com mão acima da média",0,f"No heads-up, o botão abre cerca de {q}% das mãos, e {cl} está dentro."],
          ["Só completar: mantém o pote pequeno",5,"Completar existe no heads-up, principalmente com stack curto. Aqui o plano é aumentar e cobrar do big."],
          [f"Aumentar para {br(ab)} bb: tem posição e ganha com o fold",10,f"Certo. Você põe mais {br(go)} para ganhar {br(pote)}: já dá lucro com {pc(go/(go+pote))} de fold, sem contar o pote que você ganha depois, em posição."],
          [f"Aumentar para {br(ab)} bb: o big quase sempre larga",5,"A ação é essa, o motivo não. No heads-up o big defende muita mão. Você abre porque tem posição e o preço é bom."],
          [f"All-in de {S} bb: não deixa ele jogar",0,f"Arrisca {S} bb para ganhar {br(pote)}. Quem paga está na sua frente."]],comentario=nota,eu=dict(t="O que o botão abre no heads-up",abre=[k for k,w in F.items() if w>=.5])))
    elif op==h and h!="SB":
        at={"BTN":2,"CO":3,"HJ":4,"LJ":5}[h]; FA=F; q=n
        Q.append(dict(rua="Pré-flop",pergunta=f"Todos largam até você, no {h}.\nVocê tem {cl}, com {S} bb.\nPote de {br(pote)} bb. Faltam {at} jogadores para falar.\nO que você faz?",opcoes=[
          [f"Foldar: ainda faltam {at} jogadores para falar",0,f"O {h} abre cerca de {q}% das mãos, e {cl} está dentro."],
          ["Só pagar 1 bb: vê o flop barato",1,"Entrar pagando deixa os blinds jogarem barato e entrega a iniciativa. Se a mão serve para jogar, aumente."],
          [f"Aumentar para {br(ab)} bb: está nas {q}% que abrem no {h}",10,f"Certo. Você arrisca {br(ab)} para ganhar {br(pote)}. Precisaria de {pc(ab/(ab+pote))} de fold se nunca ganhasse depois, e {cl} ganha bastante pote depois do flop."],
          [f"Aumentar para {br(ab)} bb: todos largam quase sempre",5,"A ação é essa, o motivo não. O big defende muita mão contra este tamanho. Você abre porque a mão também joga bem quando alguém paga."],
          [f"Aumentar para {br(round(ab*2.2))} bb: afasta os blinds de vez",3,"Fica caro: só continuam as mãos que estão na sua frente, e você perde mais quando leva 3-bet."]],comentario=nota,eu=dict(t=f"O que o {h} abre",abre=[k for k,w in FA.items() if w>=.5])))
    elif op==h:
        FA=faixa(SBO); q=pcr(FA)
        Q.append(dict(rua="Pré-flop",pergunta=f"Todos largam até você, no {h}.\nVocê tem {cl}, com {S} bb.\nPote de {br(pote)} bb.\nO que você faz?",opcoes=[
          ["Foldar: sem posição, o small larga quase tudo",0,f"O small abre cerca de {q}% das mãos aqui, e {cl} está dentro. Só falta um jogador."],
          ["Só completar: entra barato e esconde a mão",5,"Completar existe no small, mas aqui o plano é aumentar: você pode levar os blinds na hora e chega ao flop com a iniciativa."],
          [f"Aumentar para 2 bb: barato e já rouba o pote",5,f"O big paga 1 bb para disputar {br(3+an)}: precisa de {round(100/(4+an))}% de equidade. Fica barato demais para ele."],
          [f"Aumentar para {br(ab)} bb: tira equidade dele e fica com a iniciativa",10,f"Certo. {cl} entra nas {q}% que abrem no small. Se ninguém pagar, você leva {br(pote)} bb. Se ele pagar, você já sabe que joga fora de posição e o tamanho maior compensa."],
          [f"Aumentar para 6 bb: quanto maior, mais ele larga",4,"Ele larga mais, mas só segue com as melhores mãos. Você arrisca o dobro para ganhar o mesmo pote."]],comentario=nota,eu=dict(t="O que o small abre",abre=[k for k,w in FA.items() if w>=.5])))
        if tb>ab:
            need=(tb-ab)/(tb-ab+tb+ab+an)
            Q.append(dict(rua="Pré-flop",pergunta=f"O {v} dá 3-bet para {br(tb)} bb.\nPote de {br(tb+ab+an)} bb. Faltam {br(tb-ab)} para pagar.\nO que você faz com {cl}?",opcoes=[
              ["Foldar: contra 3-bet, só segue com par alto ou AK",1,f"Você larga demais assim. {cl} está nas mãos que pagam aqui, e o preço pede {pc(need)} de equidade."],
              [f"Pagar: {pc(need)} de equidade, e a mão joga bem depois do flop",10,f"Certo. {br(tb-ab)} ÷ ({br(tb+ab+an)} + {br(tb-ab)}) = {pc(need)}. {cl} chega nisso e ainda faz mão forte ou draw em muitos flops."],
              ["Pagar: já tem 3 bb no pote, não dá para largar",5,"A ação é essa, o motivo não. O que já foi para o pote não conta: o que decide é o preço contra a equidade."],
              [f"4-bet para {br(round(tb*2.3))} bb: toma a iniciativa de volta",4,"A 4-bet expulsa as mãos piores e deixa só as que estão na sua frente. Com esta mão, pagar guarda mais valor."],
              ["All-in: ele tem muito blefe na 3-bet",1,f"Arrisca {S} bb para ganhar {br(tb+ab+an)}. Só paga quem está na frente."]],comentario=nota,eu=dict(t=f"O que você faz contra a 3-bet",tri=["QQ","KK","AA","AKs","AKo"],paga=[k for k,w in F.items() if w>=.4])))
    elif tb>ab:
        p0=p1; post=.5 if h=="SB" else 1 if h=="BB" else 0; ris=tb-post; fo=ris/(ris+p0); mi=round(ab*2.2*2)/2
        Q.append(dict(rua="Pré-flop",pergunta=f"O {op} abre para {br(ab)} bb. Todos largam até você, no {h}.\nVocê tem {cl}, com {S} bb.\nPote de {br(p0)} bb.\nO que você faz?",opcoes=[
          ["Foldar: contra abertura, só entra com par alto",0,f"{cl} está nas {n}% de mãos que dão 3-bet aqui. Largar joga a mão fora."],
          ["Só pagar: esconde a força da mão",5 if h!="SB" else 4,"Pagar existe com parte das mãos, mas você entrega a iniciativa"+(" e ainda joga fora de posição, com o big podendo entrar atrás." if h=="SB" else ".")],
          [f"3-bet para {br(mi)} bb: arrisca pouco para o mesmo resultado",4,f"Fica barato: ele paga {br(mi-ab)} num pote de {br(p0+mi-post)}. Quase nada do range dele larga."],
          [f"3-bet para {br(tb)} bb: ganha com o fold e com a iniciativa",10,f"Certo. Você arrisca {br(ris)} para ganhar {br(p0)}. Sem flop, precisaria de {pc(fo)} de fold. Como {cl} também ganha pote depois do flop, precisa de menos."],
          [f"All-in de {S} bb: ele não consegue pagar com quase nada",1,f"Você arrisca {br(S-post)} para ganhar {br(p0)}. Quem paga está na sua frente, e as mãos piores somem."]],comentario=nota,eu=dict(t=f"3-bet do {h} contra o {op}",tri=[k for k,w in F.items() if w>=.4],paga=[])))
    else:
        po=1 if h=="BB" else 0; cu=ab-po; need=cu/(cu+p1); tr=round(ab*4.4) if po else round(ab*3)
        Q.append(dict(rua="Pré-flop",pergunta=f"O {op} abre para {br(ab)} bb. Todos largam até você, no {h}.\nVocê tem {cl}, com {S} bb.\nPote de {br(p1)} bb. {'Falta' if cu<2 else 'Faltam'} {br(cu)} para pagar.\nO que você faz?",opcoes=[
          [("Foldar: a mão é fraca para jogar um pote" if (op=="SB" and c["n"]>2) or not po else "Foldar: fora de posição, não vale entrar"),0,f"O preço pede só {pc(need)} de equidade, e {cl} passa disso"+("." if po else f" jogando em posição.")],
          [f"Pagar: o preço pede {pc(need)} de equidade",10,f"Certo. {br(cu)} ÷ ({br(p1)} + {br(cu)}) = {pc(need)}. {cl} está nas mãos que "+("defendem o big." if po else f"pagam no {h}, e você joga a mão toda em posição.")],
          (["Pagar: já tem 1 bb no pote",5,"A ação é essa, o motivo não. A ficha que já está no pote não é mais sua. O que decide é o preço contra a equidade."] if po else ["Pagar: se acertar o flop, ganha um pote grande",5,"A ação é essa, o motivo não. Você erra o flop na maioria das vezes. O call se paga pelo preço, pela posição e pelos potes que você toma sem acertar."]),
          [f"3-bet para {tr} bb: toma a iniciativa",4,"A 3-bet existe com as melhores mãos e alguns blefes. Com esta, ela tira as mãos piores do pote e deixa as melhores."],
          [f"All-in de {S} bb: ele abre muita mão e larga",0,f"Arrisca {br(S-po)} para ganhar {br(p1)}. Quando ele paga, você está muito atrás."]],comentario=nota,eu=dict(t=f"O que o {h} paga contra o {op}",paga=[k for k,w in F.items() if w>=.4],tri=[k for k in ("QQ","KK","AA","AKs","AKo")])))
    return Q
def w_(k): return RK.index(k[0])*13+RK.index(k[1])
def motivo(a,eq,rio):
    if a in "BRA": return "por valor, mão pior paga" if eq>=.6 else "cobra os draws e protege a equidade" if eq>=.42 and not rio else "como blefe, faz mão melhor largar"
    if a=="X": return "deixa ele apostar com mão pior" if eq>=.58 else "segura o pote e realiza a equidade" if eq>=.3 and not rio else "ganha no showdown quando está na frente" if eq>=.3 else "pouca equidade para aumentar o pote"
    if a=="C": return "a equidade cobre o preço" if rio else "o preço é bom e ainda vêm cartas"
    return "a equidade não cobre o preço"
FALSO={"X":[("já desistiu da mão","Check aqui não é desistência: você ainda decide nas próximas ações."),("assim ninguém aumenta contra você","Medo de aumento não é motivo. O que decide é o EV."),("para pagar qualquer aposta depois","Check não promete call. Depende do tamanho que ele apostar.")],
 "C":[("para não ser blefado","Ninguém paga por orgulho. O que decide é o preço contra a equidade."),("já tem muita ficha no pote","O que já foi para o pote não conta. O que decide é o preço contra a equidade."),("ele aposta sempre aqui","Sempre é palpite. Conte os combos que apostam desse jeito.")],
 "F":[("só paga com top pair ou melhor","Não existe mão mínima fixa. O que decide é o preço contra a equidade."),("já perdeu ficha demais nesta mão","O que já saiu não conta. O que decide é o EV daqui para a frente."),("ele nunca blefa aqui","Nunca é palpite. Conte os combos do range dele.")]}
GER=[("para saber onde está na mão","Aposta não é pergunta. Ela existe para ser paga por mão pior ou para tirar equidade dele."),("para acabar logo com a mão","Levar o pote já é bom, mas pressa não é motivo. O que decide é o EV contra o range dele."),("já investiu na mão, precisa seguir","Uma ação anterior não obriga a próxima. Cada rua tem a sua conta.")]
def falso(a,eq,rio,sem=0):
    if a in "BRA":
        g=GER[sem%3:]+GER[:sem%3]
        if eq>=.6: return [("como blefe, faz mão melhor largar","O lucro vem de mão pior pagando, não de fold de mão melhor.")]+g
        if eq<.42: return [("por valor, mão pior paga","Quem paga está quase sempre na frente: o lucro vem do fold"+("." if rio else " e do que a sua mão ainda pode virar."))]+g
        return g
    f=FALSO[a]; return f[sem%3:]+f[:sem%3]
def doc(M,H,x,ident,fmt):
    c=SC[M["cen"]]; h,v=M["hero"],M["vil"]; oo=M["oop"]==h; F=faixa(c["oop"] if oo else c["ip"]); FO=faixa(c["ip"] if oo else c["oop"]); cl=x["cl"]
    n=c["n"]; L=POS[n]; op,ab,tb=c["op"],c["ab"],c["tb"]; A=[]; Q=pre(c,h,v,cl,F,FO); ou=v if op==h else h
    q=0
    for p in L[:L.index(op)]: A.append(dict(p=p,a="fold"))
    if op==h: A.append(dict(p=h,a="pensa",q=0)); q=1
    A.append(dict(p=op,a="raise",to=ab))
    for p in L[L.index(op)+1:]:
        if p==ou:
            if p==h: A.append(dict(p=h,a="pensa",q=0)); q=1
            A.append(dict(p=p,a="raise",to=tb) if tb>ab else dict(p=p,a="call"))
        else: A.append(dict(p=p,a="fold"))
    if tb>ab:
        if op==h: A.append(dict(p=h,a="pensa",q=1)); q=2
        A.append(dict(p=op,a="call"))
    A.append(dict(rua="Flop",cartas=[fc(z) for z in M["flop"]])); nb=3; hp=0 if oo else 1; cur=[0,0]; qi=0; last=None
    pl=lambda p:h if p==hp else v
    def ac(p,a,to):
        if a=="F": A.append(dict(p=pl(p),a="fold"))
        elif a=="X": A.append(dict(p=pl(p),a="check"))
        elif a=="C": A.append(dict(p=pl(p),a="call")); cur[p]=cur[1-p]
        else: A.append(dict(p=pl(p),a="raise" if max(cur)>0 else "bet",to=round(to/10,1))); cur[p]=to
    for e in H["l"]:
        if "c" in e: nb+=1; cur=[0,0]; A.append(dict(rua="Turn" if nb==4 else "River",cartas=[fc(e["c"])])); continue
        if "a" in e: ac(e["p"],e["a"],e["x"]); last=(e["p"],e["a"],e["x"]); continue
        z=x["q"][qi]; qi+=1
        if len(e["d"])==1: ac(hp,e["d"][0][0],e["d"][0][1]); last=(hp,e["d"][0][0],e["d"][0][1]); continue
        eq,P,fal,bd=z["_eq"],z["_P"],z["_fal"],z["_bd"]; rio=len(bd)==5; D=e["d"]; S=conjunto(e["o"]); fz=forca(H["h"]+bd); g=pd_=em=0
        for o in S:
            t=forca([o[0],o[1]]+bd); g+=t<fz; pd_+=t>fz; em+=t==fz
        ops=[]; un="bb de ICM" if c["pay"] else "bb"; bi=z["k"]
        for i,(o,a) in enumerate(zip(z["o"],D)):
            per=o[1]*10/P; pts=10 if o[2] else max(0,min(8,round(8-per*40)))
            tx=o[3]; ops.append([o[0].replace("Fold","Foldar").replace("Call de","Pagar").replace("Check","Dar check")+": "+("a mão está no limite do preço" if a[0]=="F" and o[2] and any(t[2] and D[k2][0]!="F" for k2,t in enumerate(z["o"])) else motivo(a[0],eq,rio)),pts,("Certo. " if o[2] and not tx.startswith("Certo") else "")+tx,i])
        a0=D[bi][0]; sem=int(h01(H['h'],bd)*997); fk=falso(a0,eq,rio,sem); j=0
        while len(ops)<5 and j<2:
            ops.append([ops[bi][0].split(": ")[0]+": "+fk[j][0],5,"A ação é essa, o motivo não. "+fk[j][1],90+j]); j+=1
        outro=[i for i in range(len(D)) if i!=bi]; j=0
        while len(ops)<5 and j<4:
            i=outro[j%len(outro)]; f2=falso(D[i][0],eq,rio,sem+1)[j//len(outro)%3]; ops.append([ops[i][0].split(": ")[0]+": "+f2[0],max(0,min(ops[i][1],5)-1),("Aqui o motivo não vale. " if z["o"][i][2] else "Nem a ação nem o motivo. ")+f2[1],95+j]); j+=1
        ordem={"F":0,"X":1,"C":2,"B":3,"R":4,"A":5}
        cab=f"{z['r']} {' '.join(fc(t) for t in bd[:3])}." if len(bd)==3 else f"{z['r']}: {fc(bd[-1])}. Mesa {' '.join(fc(t) for t in bd)}."
        ult=(f"O {v} {'vai all-in' if last and last[1]=='A' else 'aposta' if max(cur)==cur[1-hp] and cur[hp]==0 else 'aumenta'}. Faltam {f1(fal)} bb para pagar." if fal else f"O {v} deu check. É a sua vez." if last and last[1]=="X" and A[-1].get("a")=="check" else "Você fala primeiro.")
        pt=f"{cab}\nVocê tem {z['m']}.\nPote de {f1(P)} bb, com {z['st']} bb atrás.\n{ult}\nQual é a jogada certa, pelo motivo certo?"
        com=z["w"]+f"\nPlacar{'' if rio else ' agora'}: você ganha de {g} combo{'s' if g!=1 else ''} e perde de {pd_}"+(f", com {em} empate{'s' if em!=1 else ''}" if em else "")+f". Equidade: {pc(eq)}.\nEV de cada ação, comparado com a melhor:\n"+"\n".join("• "+o[0]+": "+("a melhor" if o[1]<.05 else "−"+br(o[1])+" "+un) for o in z["o"])
        A.append(dict(p=h,a="pensa",q=q)); q+=1; Q.append(dict(rua=z["r"],pergunta=pt,opcoes=[o[:3] for o in ops],comentario=com,vb="".join(ch(o[0])+ch(o[1]) for o in S)))
        ac(hp,D[bi][0],D[bi][1]); last=(hp,D[bi][0],D[bi][1])
    if last[1]!="F":
        if nb<5: return None
        A.append(dict(p=v,a="mostra",cartas=[fc(t) for t in sorted(H["v"],reverse=True)]))
    st={"*":c["S"]}
    if c["st"]: st={p:s for p,s in c["st"].items() if p!="fora"}
    me=f"{c['nome']} · Mesa de {n}"+("" if c["st"] else f" · {c['S']} bb")
    if c["pay"]: me+=" · prêmios em %: "+" / ".join(br(p) for p in c["pay"])
    d=dict(id=ident,fmt=fmt,titulo=f"{cl} no {h} contra o {v}",nivel="Difícil",data="2026-12-30",rua="Mão completa",solver=1,oculta=True,mesa=me,jogadores=n,stacks=st,blinds=[.5,1],ante=0,hero=h,rival=v,cartas=x["h"],acoes=A,board=[],perguntas=Q,fim=x["fim"])
    if c["ante"]: d["anteBB"]=1
    if x["leak"]: t,k=x["leak"].split(":"); d["leitura"]=f"O {v} "+LEAK[t](float(k)); Q[0]["pergunta"]="Leitura: o "+v+" "+LEAK[t](float(k))+"\n"+Q[0]["pergunta"]
    return d
def limpas(fn,lim=.7):
    M,R,H=carrega(fn); c=SC[M["cen"]]; oo=M["oop"]==M["hero"]; F=faixa(c["oop"] if oo else c["ip"]); G=faixa(c["ip"] if oo else c["oop"]); o=[]
    for h in H:
        if F.get(cls(h["h"]),0)<lim or G.get(cls(h["v"]),0)<.4: continue
        ru=set(); r=0
        for e in h["l"]:
            if "c" in e: r+=1
            if "d" in e and len(e["d"])>1: ru.add(r)
        if len(ru)<3: continue
        x=mao(M,h,R,True)
        if x and sum(any(not z[2] for z in q["o"]) for q in x["q"])>=2: x["_H"]=h; x["_M"]=M; x["_fn"]=fn; o.append(x)
    o.sort(key=lambda x:-x["nota"]); return M,o
