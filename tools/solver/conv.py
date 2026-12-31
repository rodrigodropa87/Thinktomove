import json,glob,sys,collections,random,itertools,re
import cen; from cen import *
SC={c["id"]:c for c in C3+I3+[BW,BWC,BW3]+DF+SX+HU+CUR}
RK="23456789TJQKA"; NP="♣♦♥♠"
fc=lambda c:RK[c//4].replace("T","10")+NP[c%4]
def cls(h):
    a,b=sorted(h,reverse=True); x,y=RK[a//4],RK[b//4]
    return x+y+("" if x==y else "s" if a%4==b%4 else "o")
f1=lambda x:(("%.1f"%(x/10)).replace(".",",")).replace(",0","") if x>=0 else "−"+f1(-x)
pc=lambda x:"%d%%"%round(100*x)
_ST=[None]*8192
def _s(m):
    r=0
    for i in range(12,3,-1):
        if m>>(i-4)&31==31: return i
    return 3 if m&0x100F==0x100F else 0
for m in range(8192): _ST[m]=_s(m)
def forca(cs):
    n=[0]*13; su=[0]*4
    for c in cs: n[c>>2]+=1; su[c&3]|=1<<(c>>2)
    for s in su:
        if bin(s).count("1")>=5:
            if _ST[s]: return (8,_ST[s])
            return (5,)+tuple([i for i in range(12,-1,-1) if s>>i&1][:5])
    q=[i for i in range(12,-1,-1) if n[i]==4]; t=[i for i in range(12,-1,-1) if n[i]==3]; p=[i for i in range(12,-1,-1) if n[i]==2]; o=[i for i in range(12,-1,-1) if n[i]]
    if q: return (7,q[0],max(i for i in o if i!=q[0]))
    if t and (len(t)>1 or p): return (6,t[0],max(t[1:]+p))
    m=sum(1<<i for i in o)
    if _ST[m]: return (4,_ST[m])
    if t: return (3,t[0])+tuple([i for i in o if i!=t[0]][:2])
    if len(p)>1: return (2,p[0],p[1],max(i for i in o if i not in p[:2]))
    if p: return (1,p[0])+tuple([i for i in o if i!=p[0]][:3])
    return (0,)+tuple(o[:5])
def proj(h,b):
    if len(b)==5: return ""
    al=list(h)+list(b); fl=any(sum(c%4==s for c in al)==4 and any(c%4==s for c in h) for s in range(4))
    m={c//4 for c in al}; mb={c//4 for c in b}; o=set()
    for r in range(13):
        if r in m: continue
        k=sum(1<<i for i in m|{r}); kb=sum(1<<i for i in mb|{r})
        if _ST[k] and _ST[k]!=_ST[kb]: o.add(r)
    st="sequência aberta" if len(o)>=2 else "gutshot" if o else ""
    return "flush draw e "+("sequência aberta" if len(o)>=2 else "gutshot") if fl and st else "flush draw" if fl else st
NOM=["2","3","4","5","6","7","8","9","10","J","Q","K","A"]
def fala(h,b):
    v=forca(list(h)+list(b)); bb=forca(b) if len(b)==5 else None; k=v[0]; br=sorted({c//4 for c in b},reverse=True); hr=sorted((c//4 for c in h),reverse=True); p=proj(h,b)
    if k==3 and max(sum(c//4==r for c in b) for r in br)==3: s=("ás alto" if 12 in hr else "carta alta")+", com a trinca na mesa"
    elif k==0: s="ás alto" if 12 in hr else "carta alta"; ov=sum(r>br[0] for r in hr); s+= " com duas overcards" if ov==2 and len(b)<5 and 12 not in hr else ""
    elif k==1:
        r=v[1]
        if hr[0]==hr[1]: s=("overpair" if r>br[0] else "par na mão")+f" de {NOM[r]}"
        elif r in hr: s=("top pair" if r==br[0] else "segundo par" if len(br)>1 and r==br[1] else "par baixo")+f", {NOM[r]}"
        else: s=("ás alto" if 12 in hr else "carta alta")+", com o par na mesa"
    elif k==2:
        mb=[r for r in set(c//4 for c in b) if sum(c//4==r for c in b)>=2]
        if hr[0]==hr[1] and mb: s=("overpair" if hr[0]>br[0] else "par na mão")+f" de {NOM[hr[0]]}, com par na mesa"
        elif mb and len(mb)>1 and not any(r in v[1:3] for r in hr): s="só os dois pares da mesa"
        elif mb: r=[x for x in v[1:3] if x in hr and x not in mb]; s=f"par de {NOM[r[0]]}, com par na mesa" if r else "dois pares"
        else: s=f"dois pares, {NOM[v[1]]} e {NOM[v[2]]}"
    else:
        s={3:"trinca de "+NOM[v[1]],4:"sequência",5:"flush",6:"full house",7:"quadra",8:"straight flush"}[k]
        if bb and bb==v: s+=" na mesa"
    return s+(f" e {p}" if p and k<4 else "")
def grupo(h,b):
    v=forca(list(h)+list(b)); k=v[0]; br=sorted({c//4 for c in b},reverse=True); hr=[c//4 for c in h]; base=forca(b) if len(b)==5 else None
    if base and base[:1]==v[:1] and k>=3: return 5
    kb=max(collections.Counter(c//4 for c in b).values()); npb=sum(x==2 for x in collections.Counter(c//4 for c in b).values())
    if k>=3 : return 0 if not(k==3 and kb==3) else 5
    if k==2 and npb==0: return 1
    ef=k-min(npb,1) if npb else k
    if ef>=1 and (k==1 or npb):
        mm=[r for r in hr if r in br and not(sum(c//4==r for c in b)>1)] ; pp=hr[0] if hr[0]==hr[1] else None
        if pp is not None: return 2 if pp>br[0] else 3
        if mm: return 2 if max(mm)==br[0] else 3
    return 4 if proj(h,b) else 5
GN=["Trinca ou melhor","Dois pares","Overpair ou top pair","Par menor","Draw","Nada feito"]
LEAK={"overfold":lambda x:f"larga demais. No flop e no turn, ele larga {pc(x)} das mãos que deveria pagar.","station":lambda x:f"paga demais. No flop e no turn, ele paga {pc(x)} das mãos que deveria largar.","overbet":lambda x:f"aposta demais no flop e desiste no turn. Faz c-bet com {pc(x)} das mãos que deveria dar check, e no turn freia com quase todas as mãos fracas.","passive":lambda x:f"só aposta com mão forte. Dá check com {pc(x)} das apostas médias e dos blefes que deveria fazer."}
def icmt(c):
    v=[list(map(float,l.split())) for l in open(f"icm_{c['id']}.txt")]; return v
def carrega(fn):
    L=[json.loads(x) for x in open(fn)]; return L[0],L[1]["root"],L[2:]
def mao(M,H,root,drill=False):
    c=SC[M["cen"]]; hero,vil=M["hero"],M["vil"]; hp=0 if hero==M["oop"] else 1; sp=M["sp"]; T=icmt(c) if c["pay"] else None; un="bb de ICM" if T else "bb"
    b=list(M["flop"]); put=[0,0]; ini=[0,0]; hist=[]; Q=[]; ok=True; rua="Flop"; nota=0; expl=0; eqs=[]
    U=lambda p:"Você" if p==hp else "Ele"; ult=None; txt=[]
    def faz(p,a,x):
        nonlocal ult
        o=1-p; tot=put[p]-ini[p]; fal=put[o]-put[p]
        if a=="X": s=("você dá check" if p==hp else "ele dá check")
        elif a=="C": s=("você paga " if p==hp else "ele paga ")+f1(fal); put[p]=put[o]
        elif a=="F": s=("você larga" if p==hp else "ele larga")
        else:
            tp="aposta" if put[p]==put[o] else "aumenta para"; put[p]=ini[p]+x
            s=("você " if p==hp else "ele ")+(tp+" "+f1(x) if a!="A" else ("vai all-in, " if True else "")+f1(x))
        txt.append(s); ult=a
    for e in H["l"]:
        if "c" in e:
            b.append(e["c"]); ini[:]=put; hist.append([rua,". ".join([", ".join(txt)])]); txt=[]; rua="Turn" if len(b)==4 else "River"; continue
        if "a" in e: faz(e["p"],e["a"],e["x"]); continue
        P=sp+sum(put); 
        if e["tb"]!=put: return None
        A=e["d"]; ev=[a[2] for a in A]; k=e["k"]; m=max(ev); lim=max(2.0,.006*P); fal=put[1-hp]-put[hp]; opp=e["o"]; hs=forca(H["h"]+b) if 1 else 0
        W=sum(o[2] for o in opp)
        if W<8: return None
        g=[[0,0,0] for _ in GN]; tot=[0,0,0]; pag=[0,0,0]
        for o in opp:
            v=forca([o[0],o[1]]+b); j=0 if v<hs else 1 if v>hs else 2; q=grupo([o[0],o[1]],b); g[q][j]+=o[2]; tot[j]+=o[2]
            if len(o)>3: pag[j]+=o[2]*(1-o[3])
        eq=e["q"]; ops=[]; st=put[hp]-ini[hp]; best=A[k]
        for n,(a,x,v,fr) in enumerate(A):
            d=v-m; bom=d>=-lim; ff=e["ff"][n]
            resto="" if d>=-0.05 else f" Fica {f1(-d)} {un} abaixo da melhor." if not bom else f" Diferença de só {f1(-d) if -d>=1 else "0,1"} {un}."
            if a=="F":
                l="Fold"; mm=max(x_ for i,x_ in enumerate(ev) if i!=n)-v
                r="Certo: qualquer outra ação perde mais." if bom and mm<=0 else f"Largar deixa {f1(mm)} {un} na mesa." ; resto="" if not bom or mm<=0 else resto
            elif a=="X": l="Check"; r=f"Sua equidade é {pc(eq)} contra o range dele."+(" Check guarda o pote do tamanho certo." if n==k and eq>.35 else " Sem aposta, você desiste dos folds dele." if not bom and eq<.5 else " Você deixa de cobrar das mãos piores." if not bom else "")
            elif a=="C":
                l=f"Call de {f1(fal)} bb"; need=fal/(P+fal)
                if T:
                    w,lo=T[2*hp],T[2*hp+1]; z=put[1-hp]; F_=lo[put[hp]]; need2=(F_-lo[z])/(w[z]-lo[z]); r=f"Em fichas, pede {pc(need)} de equidade; no ICM, {pc(need2)}. Você tem {pc(eq)}."
                else: r=f"{f1(fal)} ÷ ({f1(P)} + {f1(fal)}) = {pc(need)} de equidade para pagar. Você tem {pc(eq)}."
                if len(b)<5 and bom and eq<(need2 if T else need): r+=" O resto vem do que você ainda ganha nas próximas cartas."
                if not bom and eq>=(need2 if T else need): r+=" A conta fecha, mas ainda faltam apostas e outra ação rende mais." if v<m and v>ev[0] else " A conta crua fecha, mas você não realiza toda essa equidade."
            else:
                ris=x-st; ap=put[0]==put[1]; pr=ris/(P+ris)
                l=(f"All-in de {f1(x)} bb" if a=="A" else f"Apostar {f1(x)} bb ({pc(ris/P)} do pote)" if ap else f"Aumentar para {f1(x)} bb")
                r=""
                if ff>=0:
                    r=f"Ele larga {pc(ff)} e paga com {pc(1-ff)} do range." if eq>=.6 else f"Como blefe puro, pede {pc(pr)} de fold"+(" em fichas" if T else "")+f". Ele larga {pc(ff)}."
                    if not bom: r+=(" O fold não cobre o risco." if ff<pr and eq<.5 else " Sobram as mãos melhores e as piores saem." if eq>=.5 and ff>=.5 else " O fold paga a aposta, mas outra ação guarda mais valor." if ff>=pr else " Você põe dinheiro demais para o que recebe de volta.")
                if len(b)==5 and n==k and sum(pag)>=1:
                    gg,pp=round(pag[0]),round(pag[1]); r+=f" Quando ele paga, você ganha de {gg} combo{'s' if gg!=1 else ''} e perde de {pp}."
            ops.append([l,max(0,round(-d/10,2))+0,1 if bom else 0,(r+resto).strip(),round(fr,2)])
        if rua=='Flop' and best[0] in 'BRA' and e['ff'][k]>.85: return None
        pas=best[0] in "XC"
        if eq>(.82 if drill else .75) and pas: return None
        bons=[o for o in ops if o[2]]; ruim=[o[1] for o in ops if not o[2]]
        tip=set("P" if A[i][0] in "XC" else "F" if A[i][0]=="F" else "G" for i,o in enumerate(ops) if o[2])
        fl=fala(H["h"],b); ag=best[0] in "BRA"; ff=e["ff"][k]; est="agora" if len(b)<5 else "no showdown"
        curto=lambda o:o[0].split(" (")[0].lower().replace("all-in","all-in")
        if len(tip)>1:
            pior=max(ruim_:=[o for o in ops if not o[2]],key=lambda o:o[1]) if ruim else None
            w=f"Spot mixed com {fl}: "+" e ".join([", ".join(curto(o) for o in bons[:-1]),curto(bons[-1])])+" dão quase o mesmo EV."+(f" O erro caro é {curto(pior)}: custa {f1(pior[1]*10)} {un}." if pior else "")
        elif ag and eq>=.6: w=f"Aposta por valor. Com {fl}, você tem {pc(eq)} contra o range dele e quer mão pior pagando."
        elif ag and eq>=.42: w=f"Com {fl}, você aposta com iniciativa: cobra de quem tem pouca equidade e protege a sua."
        elif ag: w=f"Você tem {fl} e só {pc(eq)} de equidade. A aposta vive do fold: ele larga {pc(ff)}."+(" Se pagar, ainda há cartas que melhoram a sua mão." if len(b)<5 and eq>=.22 else "")
        elif best[0]=="F": w=f"Com {fl}, a mão para aqui. Ter dado 3-bet não obriga a continuar." if M["cen"][0] in "ci" else f"Com {fl}, a mão para aqui: largar custa zero a partir de agora."
        elif best[0]=="C": w=f"Com {fl}, pagar rende mais que largar e mais que transformar a mão em blefe."
        elif eq>=.58: w=f"Com {fl}, você está na frente ({pc(eq)}), mas o check rende mais: deixa ele apostar com mão pior e não infla o pote contra a parte forte do range dele."
        else: w=f"Com {fl}, a aposta não faz mão melhor largar o bastante nem mão pior pagar o bastante. Guarde a sua equidade."
        if M["leak"]:
            lk=M["leak"].split(":")[0]; x_=""
            if rua!="River":
                if lk=="overfold" and ag and eq<.6: x_=" É aqui que você explora: ele larga demais, então aposte mais vezes sem mão feita."
                if lk=="station" and ag and eq>=.6: x_=" Contra quem paga demais, o lucro está em apostar por valor."
                if lk=="station" and not ag and eq<.5: x_=" Contra quem paga demais, o blefe perde força."
                if lk=="overbet" and rua=="Flop" and fal and best[0]!="F": x_=" Ele faz c-bet com mão demais, então defender rende."
                if lk=="overbet" and rua=="Turn" and ag and not fal: x_=" O check dele no turn mostra a desistência: ataque."
                if lk=="passive" and fal and best[0]=="F": x_=" Ele só aposta com mão forte. Respeite."
                if lk=="passive" and ag and not fal: x_=" Ele freou com muita mão média e fraca: ataque o check."
            w+=x_; expl+=bool(x_)
        eqs.append(eq); custo=sorted(o[1] for o in ops if not o[2]); 
        if custo: nota+=1 if .02*P/10<=custo[0]<=.25*P/10 else .3
        if ruim or drill: Q.append(dict(_e=e,_P=P,_fal=fal,_eq=eq,_bd=list(b),_lk=x_ if M['leak'] else '',r=rua,b=len(b),a=[x for x in txt],p=f1(P),st=f1(M["eff"]-put[hp]),f=f1(fal) if fal else "",m=fl,o=ops,w=w,pl=[round(x) for x in tot],g=[[GN[i],round(x[0]),round(x[1]),round(x[2])] for i,x in enumerate(g) if sum(x)>=.5],k=k))
        faz(hp,A[k][0],A[k][1])
    hist.append([rua,", ".join(txt)])
    if len(Q)<(3 if drill else 2): return None
    if ult=="F": last=txt[-1]; fim="Ele larga. O pote é seu." if last.startswith("ele") else "Você larga e guarda o resto do stack."
    else:
        while len(b)<5: return None
        a_,v_=forca(H["h"]+b),forca(H["v"]+b); fim=f"Showdown: ele mostra {fc(H['v'][0])} {fc(H['v'][1])} ({fala(H['v'],b)}). "+("Você ganha." if a_>v_ else "Você perde, mas o que vale é o EV da decisão, não esta carta." if a_<v_ else "Pote dividido.")
    return dict(c=M["cen"],leak=M["leak"],h=[fc(x) for x in sorted(H["h"],reverse=True)],cl=cls(H["h"]),b=[fc(x) for x in b],hi=hist,q=Q,fim=fim,nota=.5*expl-(.8 if sum(eqs)/len(eqs)>.8 else 0)+nota/len(Q)+.12*len(Q)+.3*sum(1 for e in H['l'] if 'd' in e and e['d'][e['k']][0] in 'BRA'),hero=hero,vil=vil,_f=tuple(M["flop"]),_ln="|".join(x[1] and re.sub(r"[\d,]+","",x[1]) for x in hist),_bw=M)
if __name__=="__main__":
    for fn in sys.argv[1:]:
        M,R,H=carrega(fn); z=[mao(M,h,R) for h in H]; z=[x for x in z if x]; print(fn,len(H),len(z)); z.sort(key=lambda x:-x["nota"])
        for x in z[:2]:
            print(x["cl"],x["h"],x["b"],x["hi"],x["fim"])
            for q in x["q"]: print("  ",q["r"],q["a"],"pote",q["p"],q["m"],"|",q["w"],q["pl"],q["g"]); [print("      ",o) for o in q["o"]]
