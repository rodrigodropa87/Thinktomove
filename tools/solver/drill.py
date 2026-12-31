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
_EQ={}
EQF='eqpre.json'
if os.path.exists(EQF): _EQ={tuple(k.split('|')):v for k,v in json.load(open(EQF)).items()}
import atexit; atexit.register(lambda:json.dump({'|'.join(k):v for k,v in _EQ.items()},open(EQF,'w')))
def eqpre(cl,G,tag):
    """equidade da mão contra a faixa dele, com as cinco cartas sorteadas"""
    if (cl,tag) in _EQ: return _EQ[cl,tag]
    r=random.Random(cl+tag); a,b_=RK.index(cl[0]),RK.index(cl[1]); h=(a*4+0,b_*4+(0 if cl.endswith("s") else 1)); V=[]
    for k,w in G.items():
        x,y=RK.index(k[0]),RK.index(k[1])
        for i in range(4):
            for j in range(4):
                if (x==y and i<j) or (x!=y and (k[2]=="s")==(i==j)):
                    u=(x*4+i,y*4+j)
                    if not set(u)&set(h): V.append((u,w))
    vs=r.choices([u for u,_ in V],[w for _,w in V],k=4000); t=0
    for u in vs:
        f=set(h)|set(u); m=[]
        while len(m)<5:
            c_=int(r.random()*52)
            if c_ not in f: f.add(c_); m.append(c_)
        p,q=forca(list(h)+m),forca(list(u)+m); t+=1 if p>q else .5 if p==q else 0
    _EQ[cl,tag]=100*t/4000; return _EQ[cl,tag]
def grade(certo,passo,sem,fmt,expl,lo=0,hi=100,pesos=(10,7,4,2,1)):
    """cinco números próximos; o certo cai em qualquer posição"""
    lo=min(lo,certo-.001); hi=max(hi,certo+.001); passo=min(passo,(hi-lo)/4.3); sl=sem%5; v=[certo+(i-sl)*passo for i in range(5)]
    while min(v)<lo and sl>0: v=[x+passo for x in v]; sl-=1
    while max(v)>hi and sl<4: v=[x-passo for x in v]; sl+=1
    out=[(x,pesos[abs(i-sl)],expl(x,i==sl)) for i,x in enumerate(v)]
    longe=[x for k in (3.2,4.7,6.1) for x in (v[0]-k*passo,v[-1]+k*passo) if lo<x<hi]
    for x in longe[:2]: out.append((x,0,expl(x,False)))
    k=len(out)
    while len(out)<7: x=(max(o[0] for o in out)+hi)/2 if hi-max(o[0] for o in out)>min(o[0] for o in out)-lo else (min(o[0] for o in out)+lo)/2; out.append((x,0,expl(x,False)))
    return [[fmt(x),p,e] for x,p,e in sorted(out,key=lambda t:t[0])]
def meio(x): return round(x*2)/2
PAD=[(-4,-3,-1,0,2),(-2,-1,0,1,3),(-3,-1,0,1,2),(-1,0,1,2,4),(-3,-2,-1,0,1),(0,1,2,3,4),(-1,0,1,3,4)]
def tamanhos(tb,sem,passo,mi=2):
    """cinco tamanhos vizinhos do de referência, em passos fixos"""
    P=[p for p in PAD if tb+p[0]*passo>=mi-1e-9]; return [round(tb+k*passo,2) for k in P[sem%len(P)]]
def pre(c,h,v,cl,F,FO,sem=0):
    """pré-flop: tamanhos vizinhos, frequência ou a conta exata do spot"""
    Q=[]; op,ab,tb=c["op"],c["ab"],c["tb"]; an=1 if c["ante"] else 0; S=c["S"]; n=pcr(F); pote=1.5+an; p1=pote+ab-(.5 if op=="SB" else 0)
    nota="Pré-flop: faixa e tamanhos de referência da ThinktoMove, não é conta de solver. Do flop em diante, tudo é solver."
    P_=lambda x:f"{round(x)}%"; B_=lambda x:f"{br(x)} bb"; tipo=sem%2 or ab==2; t3=sem%3
    def ptam(vs,ref):
        o=sorted(vs,key=lambda x:abs(x-ref)/ref); w={o[0]:10}
        for x in o[1:]: w[x]=max(1,min(8,round(9.4-22*abs(x-ref)/ref)))
        u=set(); 
        for x in o:
            while w[x] in u and w[x]>0: w[x]-=1
            u.add(w[x])
        return w
    def abre():
        po=.5 if h=="SB" else 0; FA=F if tb==ab else faixa(SBO); q=pcr(FA); eu=dict(t=f"O que o {h} abre",abre=[k for k,w in FA.items() if w>=.5])
        ini=f"Todos largam até você, no {h}" if c["n"]>2 else "Heads-up. Você é o small e o botão"
        base=f"{ini}.\nVocê tem {cl}, com {S} bb.\nPote de {br(pote)} bb."
        if tipo:
            ris=ab-po; fo=100*ris/(ris+pote)
            Q.append(dict(rua="Pré-flop",pergunta=base+f"\nVocê aumenta para {br(ab)} bb. Sem contar o flop, com quanto de fold esse aumento já se paga sozinho?",opcoes=grade(fo,5,sem//2,P_,lambda x,ok:(f"Certo. {br(ris)} ÷ ({br(ris)} + {br(pote)}) = {P_(fo)}." if ok else f"A conta é {br(ris)} ÷ ({br(ris)} + {br(pote)}) = {P_(fo)}. "+("Você estaria exigindo fold que não precisa." if x>fo else "Com só isso de fold, o aumento sozinho perde."))),comentario=f"Você nunca precisa de tanto fold, porque {cl} também ganha pote depois do flop. O {h} abre cerca de {q}% das mãos.\n"+nota,eu=eu))
        else:
            vs=tamanhos(ab,sem//2,.2 if ab==2.2 else .25); w=ptam(vs,ab)
            Q.append(dict(rua="Pré-flop",pergunta=base+"\nVocê abre. Qual tamanho fica mais perto da referência?",opcoes=[[f"Aumentar para {('%.2f'%x).rstrip('0').rstrip('.').replace('.',',')} bb",w[x],("Certo. " if x==ab else "")+f"Precisa de {P_(100*(x-po)/(x-po+pote))} de fold para se pagar sozinho, e o big continua com {P_(100*(x-1)/(x-1+pote+x-po))} de equidade."+("" if x==ab else " Fica barato para o big." if x<ab else " Você arrisca mais e só isola as mãos boas.")] for x in vs]+[[f"Aumentar para {br(round(ab*3))} bb",0,f"Arrisca {br(round(ab*3)-po)} para ganhar {br(pote)}: só continua quem está na sua frente."],[f"All-in de {S} bb",0,f"Arrisca {br(S-po)} para ganhar {br(pote)}."]],comentario=f"Compare os dois números de cada tamanho: o fold que você precisa e o preço que você dá ao big. Referência com {S} bb no {h}: {br(ab)} bb.\n"+nota,eu=eu))
    def contra(quem,G,tag,eu,com,qual):
        e_=eqpre(cl,G,c['id']+tag)
        Q.append(dict(rua="Pré-flop",pergunta=quem+f"\nQual é a equidade de {cl} contra o range {qual}?",opcoes=grade(e_,4,sem//3,P_,lambda x,ok:(f"Certo. {P_(e_)} contra esse range." if ok else f"São {P_(e_)}. "+("Você está vendo o range dele mais fraco do que é." if x>e_ else "Você está vendo o range dele mais forte do que é."))),comentario=com(e_)+"\n"+nota,eu=eu))
    def preco(cu,pt,quem,eu,com):
        need=100*cu/(cu+pt)
        Q.append(dict(rua="Pré-flop",pergunta=quem+"\nQuanto de equidade o call precisa?",opcoes=grade(need,4,sem//3,P_,lambda x,ok:(f"Certo. {br(cu)} ÷ ({br(pt)} + {br(cu)}) = {P_(need)}." if ok else f"A conta é {br(cu)} ÷ ({br(pt)} + {br(cu)}) = {P_(need)}. "+("O seu call também entra no pote final." if x>need else "Você está vendo um preço melhor do que o real."))),comentario=com+"\n"+nota,eu=eu))
    if op==h:
        abre()
        if tb>ab:
            pt=tb+ab+an; nd=100*(tb-ab)/(tb-ab+pt); contra(f"O {v} dá 3-bet para {br(tb)} bb.\nVocê tem {cl}.\nPote de {br(pt)} bb. Faltam {br(tb-ab)} para pagar.",FO,"v",dict(t="O que você faz contra a 3-bet",tri=["QQ","KK","AA","AKs","AKo"],paga=[k for k,w in F.items() if w>=.4]),lambda e_:f"O preço pede {P_(nd)} e você tem {P_(e_)}. A sobra precisa pagar o que você não realiza"+(" fora de posição." if h=="SB" else "."),"de 3-bet dele")
    elif tb>ab:
        post=.5 if h=="SB" else 1 if h=="BB" else 0; ris=tb-post; eu=dict(t=f"3-bet do {h} contra o {op}",tri=[k for k,w in F.items() if w>=.4],paga=[])
        base=f"O {op} abre para {br(ab)} bb. Todos largam até você, no {h}.\nVocê tem {cl}, com {S} bb.\nPote de {br(p1)} bb."
        if t3==2:
            nn=pcr(FO); contra(base+f"\\nVocê dá 3-bet para {br(tb)} e ele paga.",FO,"v",eu,lambda e_:f"Contra quem paga, {cl} tem {P_(e_)}. "+("É 3-bet por valor: ganha também quando é paga." if e_>=52 else "Aqui a 3-bet vive do fold e do que a mão vira depois do flop: bloqueador e flush draw pesam mais que essa equidade."),"que paga a 3-bet")
        elif t3==1:
            fo=100*ris/(ris+p1)
            Q.append(dict(rua="Pré-flop",pergunta=base+f"\nVocê dá 3-bet para {br(tb)}. Sem contar o flop, com quanto de fold ela já se paga sozinha?",opcoes=grade(fo,5,sem//2,P_,lambda x,ok:(f"Certo. {br(ris)} ÷ ({br(ris)} + {br(p1)}) = {P_(fo)}." if ok else f"A conta é {br(ris)} ÷ ({br(ris)} + {br(p1)}) = {P_(fo)}. "+("Você estaria exigindo fold que não precisa." if x>fo else "Com só isso de fold, a 3-bet sozinha perde."))),comentario=f"Com {cl} você precisa de menos que isso, porque a mão ainda recupera parte do pote quando ele paga. O {h} dá 3-bet com cerca de {n}% das mãos aqui.\n"+nota,eu=eu))
        else:
            vs=tamanhos(tb,sem//3,.5 if tb<8 else 1,2*ab); w=ptam(vs,tb)
            Q.append(dict(rua="Pré-flop",pergunta=base+"\nVocê vai de 3-bet. Qual tamanho fica mais perto da referência?",opcoes=[[f"3-bet para {br(x)} bb",w[x],("Certo. " if x==tb else "")+f"Precisa de {P_(100*(x-post)/(x-post+p1))} de fold para se pagar sozinha, e ele continua com {P_(100*(x-ab)/(x-ab+p1+x-post))} de equidade."+("" if x==tb else " Ele paga com range largo demais." if x<tb else " O pote cresce e sobra pouco stack para jogar depois.")] for x in vs]+[[f"3-bet para {br(round(tb*1.8))} bb",0,f"Precisa de {P_(100*(tb*1.8-post)/(tb*1.8-post+p1))} de fold e prende você ao pote com quase tudo."],[f"All-in de {S} bb",0,f"Precisa de {P_(100*(S-post)/(S-post+p1))} de fold. Só paga quem está na frente."]],comentario=f"Referência com {S} bb, {h} contra {op}: {br(tb)} bb. "+("Fora de posição o tamanho é maior, para cobrar a posição dele." if h in("SB","BB") else "Em posição o tamanho é menor: a posição já trabalha para você.")+"\n"+nota,eu=eu))
    else:
        po=1 if h=="BB" else 0; cu=ab-po; eu=dict(t=f"O que o {h} paga contra o {op}",paga=[k for k,w in F.items() if w>=.4],tri=[k for k in ("QQ","KK","AA","AKs","AKo")])
        q=f"O {op} abre para {br(ab)} bb. Todos largam até você, no {h}.\nVocê tem {cl}, com {S} bb.\nPote de {br(p1)} bb. {'Falta' if cu<2 else 'Faltam'} {br(cu)} para pagar."
        nd=100*cu/(cu+p1); fora=po and op!="SB" or c["n"]==2
        contra(q,FO,"v",eu,lambda e_:f"O call pede {P_(nd)} ({br(cu)} ÷ {br(cu+p1)}) e {cl} tem {P_(e_)}. "+("Fora de posição você realiza só uma parte disso, por isso a sobra importa." if fora else "Em posição você realiza boa parte disso."),f"de abertura do {op}")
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
def rotulo(t):
    t=t.replace("Fold","foldar").replace("Call de","pagar").replace("Check","check").replace("Apostar","apostar").replace("Aumentar","aumentar").replace("All-in de","all-in de")
    return re.sub(r" \((\d+)% do pote\)",r" (\1%)",t).replace("(",  "(").strip()
def texto(v,LB):
    I=sorted((i for i in range(len(v)) if v[i]>0),key=lambda i:-v[i])
    if len(I)==1: return "Sempre "+LB[I[0]]
    return "Mixed: "+", ".join(f"{v[i]*10}% {LB[i]}" for i in I)
def mixed(O,LB,P,un,sem,leak):
    """cinco estratégias próximas; o peso cai com a distância da frequência do solver e com o EV perdido"""
    r=random.Random(sem); n=len(O); fr=[o[4] for o in O]; per=[o[1]*10/P for o in O]
    # tira da mistura o ruído (menos de 6%) e a ação que perde EV de verdade
    f2=[f if f>=.06 and O[i][2] else 0 for i,f in enumerate(fr)]
    if sum(f2)<.3: i=max(range(n),key=lambda i:(-per[i],fr[i])); f2=[1.0 if j==i else 0 for j in range(n)]
    if sum(1 for f in f2 if f)>3: k=sorted(f2)[-3]; f2=[f if f>=k else 0 for f in f2]
    t=sum(f2); w=[f/t*10 for f in f2]; v=[int(x) for x in w]
    for i in sorted(range(n),key=lambda i:v[i]-w[i])[:10-sum(v)]: v[i]+=1
    v=tuple(v); tv=lambda a,b:sum(abs(x-y) for x,y in zip(a,b))/20; ca=lambda a:sum(x/10*p for x,p in zip(a,per))
    pool=set()
    ok=sorted(range(n),key=lambda i:per[i])[:4]
    for i in ok:
        for j in ok:
            if i==j: continue
            for k in range(0,11):
                a=[0]*n; a[i]=k; a[j]=10-k; pool.add(tuple(a))
    I=[i for i in range(n) if v[i]]
    if len(I)==3 or (n>=3 and r.random()<.35):
        T=I if len(I)==3 else ok[:3]
        for a in range(1,9):
            for b in range(1,10-a):
                q=[0]*n; q[T[0]],q[T[1]],q[T[2]]=a,b,10-a-b; pool.add(tuple(q))
    pool.discard(v); base=ca(v); m=lambda a:tv(a,v)+5*max(0,ca(a)-base)
    prox=sorted(per)[1]>.03 if n>1 else 0  # segunda ação perde EV de verdade: passos menores
    puras=sorted((a for a in pool if max(a)==10),key=lambda a:-m(a)); b2=puras[:1]  # duas longe do alvo
    b2+=sorted((a for a in pool if a not in b2 and all(tv(a,e)>=.09 for e in b2)),key=lambda a:-m(a)-(.3 if n>2 and all(tv(a,e)>=.29 for e in b2) else 0))[:1]
    lim=min(m(a) for a in b2); esc=[v]; perto=[a for a in pool if a not in b2 and m(a)<lim]
    for alvo in ((.1,.2,.3,.4) if prox else (.2,.3,.4,.5)):
        c=[]
        for dist in ((.09,) if prox else (.19,.09)):
            c=c or [a for a in perto if a not in esc and min(tv(a,e) for e in esc)>=dist]
        if not c: break
        esc.append(min(c,key=lambda a:abs(tv(a,v)-alvo)+9*max(0,ca(a)-base)+r.random()*.1))
    sol=texto(tuple(v),LB); ex=", ".join(f"{LB[i]} {round(100*fr[i])}%" for i in sorted(range(n),key=lambda i:-fr[i]) if fr[i]>=.01)
    dom=max(range(n),key=lambda i:v[i]); out=[]; us={10}
    for a in sorted(esc,key=m)+b2:
        d=tv(a,v); pe=max(0,ca(a)-base)*P/10
        if a==v: out.append((a,10,f"Certo. No solver, este combo faz: {ex}. "+O[dom][3].replace("Certo: q","Q").replace("Certo. ","")))
        else:
            p=max(1,min(8,round(10-9*d-45*pe*10/P))) if a not in b2 else 0
            while p in us and p>1: p-=1
            us.add(p); i=max(range(n),key=lambda i:a[i]-v[i]); dif=(a[i]-v[i])*10
            out.append((a,p,f"{LB[i][0].upper()+LB[i][1:]} entra {dif} pontos a mais que no solver ({round(100*fr[i])}%). "+(f"Custa {br(pe) if pe>=.05 else '0,1'} {un} em média." if pe>=.05 else "O EV quase empata, mas a frequência errada deixa o seu range fácil de ler." if not leak else "O EV quase empata contra este erro dele.")))
    out.sort(key=lambda t:[-t[0][i] for i in range(n)])
    return [[texto(a,LB),p,e] for a,p,e in out],(f"Spot mixed. No solver: {ex}." if sum(1 for x in v if x)>1 else f"Spot puro. No solver: {ex}."+(" As outras quase empatam em EV, mas o solver prefere guardar esta ação para outros combos." if not prox else ""))
def charada(c,z,e,P,fal,eq,hp,S,H,bd,sem,cur):
    D=e["d"]; ff=e["ff"]; A_=[i for i in range(len(D)) if .12<=ff[i]<=.88]; N=lambda x:f"{round(x)}%"
    if c["pay"] and fal and any(d[0]=="C" for d in D):
        T=icmt(c); w,lo=T[2*hp],T[2*hp+1]; my=e["tb"][hp]; z2=e["tb"][1-hp]; n2=100*(lo[my]-lo[z2])/(w[z2]-lo[z2]); n1=100*fal/(P+fal)
        if n2-n1>=4: return (f"Antes de agir: no ICM, quanto de equidade esse call pede?",grade(n2,max(4,round((n2-n1)/2)),sem//5,N,lambda x,ok:f"Certo. Em fichas seriam {N(n1)}. O risco de cair leva para {N(n2)}." if ok else f"O certo é {N(n2)}. Em fichas seriam {N(n1)}: a diferença é o risco de cair."),f"Em fichas: {f1(fal)} ÷ ({f1(P)} + {f1(fal)}) = {N(n1)}. No ICM, perder as fichas custa mais que ganhar as mesmas fichas, e o preço sobe para {N(n2)}. Você tem {pc(eq)}. A conta supõe que ninguém aposta mais depois.")
    if A_ and sem%3:
        i=A_[sem//3%len(A_)]; ri=D[i][1]-cur[hp]; be=100*ri/(P+ri); lb=rotulo(z["o"][i][0]); t=100*ff[i]
        return (f"Antes de agir: se você {('apostar' if lb.startswith('apostar') else 'aumentar' if lb.startswith('aumentar') else 'for de')} {re.sub('^(apostar|aumentar) ','',lb)}, com que frequência o range dele larga?",grade(t,7,sem//5,N,lambda x,ok:f"Certo. Ele larga {N(t)} do range." if ok else f"Ele larga {N(t)}. "+("Você deu fold demais para ele: olhe quantos pares e draws ainda pagam." if x>t else "Você deu fold de menos para ele: olhe quanta mão sem nada tem no range."),2,98),f"Ele larga {N(t)}. Como blefe puro, essa ação precisa de {N(be)}. "+("Sobra fold: qualquer mão ganharia algo aqui." if t>be+1 else "Falta fold: ela só se paga com a equidade que a sua mão ainda tem." if t<be-1 else "Está no ponto de equilíbrio."))
    if .08<=eq<=.92: return ("Antes de agir: qual é a sua equidade contra o range dele agora?",grade(100*eq,6,sem//5,N,lambda x,ok:f"Certo. {N(100*eq)} contra o range inteiro." if ok else f"São {N(100*eq)}. "+("Você contou mão dele que já largou antes." if x>100*eq else "Você está dando a ele mais mão forte do que o range tem."),1,99),f"Equidade de {N(100*eq)} contra os {len(S)} combos que sobraram. Use a tabela: o que já ganha de você, o que perde e o que ainda pode virar.")
    return None
def doc(M,H,x,ident,fmt):
    c=SC[M["cen"]]; h,v=M["hero"],M["vil"]; oo=M["oop"]==h; F=faixa(c["oop"] if oo else c["ip"]); FO=faixa(c["ip"] if oo else c["oop"]); cl=x["cl"]
    n=c["n"]; L=POS[n]; op,ab,tb=c["op"],c["ab"],c["tb"]; A=[]; sm=int(h01(H['h'],M['flop'],'pf')*99991); Q=pre(c,h,v,cl,F,FO,sm); ou=v if op==h else h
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
    reais=[i+1 for i,z in enumerate(x['q']) if len(z['_e']['d'])>1]; alvo=reais[sm//7%len(reais)]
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
        un="bb de ICM" if c["pay"] else "bb"; bi=z["k"]; sem=int(h01(H["h"],bd,"m")*99991)
        LB=[rotulo(o[0]) for o in z["o"]]; pq=sorted(o[1]*10/P for o in z["o"])
        if pq[1]>=.25 and not .08<eq<.92 and sum(t["r"]==z["r"] for t in x["q"])>1: ac(hp,D[bi][0],D[bi][1]); last=(hp,D[bi][0],D[bi][1]); continue  # decisão que ninguém erra
        ops,frase=mixed(z["o"],LB,P,un,sem,bool(x["leak"]))
        ordem={"F":0,"X":1,"C":2,"B":3,"R":4,"A":5}
        cab=f"{z['r']} {' '.join(fc(t) for t in bd[:3])}." if len(bd)==3 else f"{z['r']}: {fc(bd[-1])}. Mesa {' '.join(fc(t) for t in bd)}."
        ult=(f"O {v} {'vai all-in' if last and last[1]=='A' else 'aposta' if max(cur)==cur[1-hp] and cur[hp]==0 else 'aumenta'}. Faltam {f1(fal)} bb para pagar." if fal else f"O {v} deu check. É a sua vez." if last and last[1]=="X" and A[-1].get("a")=="check" else "Você fala primeiro.")
        sit=f"{cab}\nVocê tem {z['m']}.\nPote de {f1(P)} bb, com {z['st']} bb atrás.\n{ult}"
        vb="".join(ch(o[0])+ch(o[1]) for o in S)
        if qi==alvo:
            ca=charada(c,z,e,P,fal,eq,hp,S,H,bd,sem,cur)
            if ca: A.append(dict(p=h,a="pensa",q=q)); q+=1; Q.append(dict(rua=z["r"],pergunta=sit+"\n"+ca[0],opcoes=ca[1],comentario=ca[2],vb=vb))
        pt=sit+"\nQual estratégia fica mais perto do solver com este combo"+(", contra este erro dele?" if x["leak"] else "?")
        pr_=sorted((o[1]*10/P,i) for i,o in enumerate(z["o"]))
        ruido=any(o[4]>=.06 and not o[2] for o in z["o"])
        if len(pr_)>1 and (ruido or pr_[1][0]>=.07 or (pr_[1][0]>=.03 and sem%2)):
            i2=next((i for v_,i in pr_[1:] if v_>=.012),pr_[1][1]); cu_=z["o"][i2][1]; pas_=max(.1,round(cu_*.2,1)); mm=LB[pr_[0][1]]; l2=LB[i2]
            pt=sit+f"\nO solver escolhe {mm}. Quanto de EV custa trocar por {l2}?"
            ops=grade(cu_,pas_,sem//11,lambda x:(f"{br(x)} {un}" if pas_>=.2 else ("%.2f"%x).replace(".",",")+" "+un),lambda x,ok:f"Certo. {l2[0].upper()+l2[1:]} fica {br(cu_)} {un} abaixo, {pc(cu_*10/P)} do pote." if ok else f"São {br(cu_)} {un}, {pc(cu_*10/P)} do pote. "+("O erro é menor do que parece: parte da sua equidade continua viva." if x>cu_ else "O erro é mais caro do que parece."),.1,999)
        lin=[]
        for k2,o in enumerate(z["o"]):
            t="• "+o[0]+": "+("a melhor" if o[1]<.05 else "−"+br(o[1])+" "+un)+f", {round(100*o[4])}% das vezes"
            if e["ff"][k2]>=0:
                ri=D[k2][1]-cur[hp]; t+=f" (precisa de {pc(ri/(P+ri))} de fold, ele larga {pc(e['ff'][k2])})"
            lin.append(t)
        com=frase+("" if z["w"].startswith("Spot mixed") else "\n"+z["w"])+f"\nPlacar{'' if rio else ' agora'}: você ganha de {g} combo{'s' if g!=1 else ''} e perde de {pd_}"+(f", com {em} empate{'s' if em!=1 else ''}" if em else "")+f". Equidade: {pc(eq)}.\nEV e frequência de cada ação:\n"+"\n".join(lin)
        if ruido: com+="\nA frequência deste combo ainda tem ruído no solver: aqui, guie-se pelo EV."
        A.append(dict(p=h,a="pensa",q=q)); q+=1; Q.append(dict(rua=z["r"],pergunta=pt,opcoes=ops,comentario=com,vb=vb))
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
