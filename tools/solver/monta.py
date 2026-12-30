import json,glob,os,random,collections,sys
from conv import *
OUT="/home/claude/repo/site/maos/solver"; os.makedirs(OUT,exist_ok=True)
G2={"TT","AQs","AJs","KQs","AKo"}
def cand(pat):
    r=[]
    for fn in sorted(glob.glob(pat)):
        M,R,H=carrega(fn); z=[x for x in (mao(M,h,R) for h in H) if x]
        # sem repetir mão nem linha igual no mesmo flop
        z.sort(key=lambda x:-x["nota"]); r.append((fn,M,z))
    return r
def errou(x): 
    return x["cl"] in G2 and x["q"][0]["m"].split(",")[0].split(" e ")[0] in("carta alta","ás alto","ás alto com duas overcards","carta alta com duas overcards") or (x["cl"]=="TT" and x["q"][0]["m"].startswith("par na mão"))
usados=set()
def pega(C,n,filtro=lambda x:True,porclasse=1,porlinha=2,seed=1,teto=99):
    """rodízio entre os flops: uma mão de cada por vez"""
    out=[]; st=[(collections.Counter(),collections.Counter()) for _ in C]; 
    for volta in range(200):
        add=False
        for i,(fn,M,z) in enumerate(C):
            if len(out)>=n: break
            cc,cl=st[i]
            if sum(cc.values())>=teto: continue
            for x in z:
                k=(fn,"".join(x["h"]),"".join(x["b"]))
                k2=(fn,"".join(x["h"]))
                if k2 in usados or not filtro(x) or cc[x["cl"]]>=porclasse or cl[x["_ln"]]>=porlinha: continue
                usados.add(k2); cc[x["cl"]]+=1; cl[x["_ln"]]+=1; out.append(x); add=True; break
        if len(out)>=n or not add: break
    return out
def cheio(C,n,pl=3):
    o=pega(C,n,porlinha=pl); p=pl
    while len(o)<n and p<12: p+=2; o+=pega(C,n-len(o),porclasse=1 if p<8 else 2,porlinha=p)
    return o
def ordena(L,seed):
    """mistura sem flop repetido em sequência"""
    r=random.Random(seed); r.shuffle(L); o=[]
    while L:
        j=next((i for i,x in enumerate(L) if all(x["_f"]!=y["_f"] for y in o[-4:])),0); o.append(L.pop(j))
    return o
def pf(x):
    c=SC[x["c"]]; op,h,v=c["op"],x["hero"],x["vil"]; Eu=lambda p:"Você" if p==h else p
    ab=f1(c["ab"]*10); 
    if c["tb"]==c["ab"]:
        d=v if op==h else h
        return (f"Todos largam até você. Você abre para {ab} bb no {h} e o {d} paga." if op==h else f"{op} abre para {ab} bb. Você paga no {h}.")
    tb=f1(c["tb"]*10); q=h if op!=h else v
    return f"{op} abre para {ab} bb. Você dá 3-bet para {tb} no {h} e ele paga." if op!=h else f"Você abre para {ab} bb no {h}. O {v} dá 3-bet para {tb} e você paga."
def salva(nome,L,seed):
    L=ordena(L,seed); o=[]
    for i,x in enumerate(L):
        c=SC[x["c"]]; k={a:x[a] for a in("cl","h","b","hi","fim","hero","vil")}
        k["pf"]=pf(x); k["me"]=f"{c['nome']} · {c['S']} bb"; 
        if c["pay"]: k["icm"]=[[p,s] for p,s in c["st"].items()]; k["pay"]=[str(p).replace(".",",") for p in c["pay"]]
        if x["leak"]: t,v=x["leak"].split(":"); k["leak"]=f"O {x['vil']} "+LEAK[t](float(v))
        k["q"]=[{a:q[a] for a in("r","b","a","p","st","f","m","o","w","pl","g")} for q in x["q"]]; o.append(k)
    s=json.dumps(o,ensure_ascii=False,separators=(",",":")); open(f"{OUT}/{nome}.json","w").write(s)
    print(nome,len(o),"mãos",sum(len(x["q"]) for x in o),"decisões",len(s)//1024,"KB","certa=",collections.Counter(max(q["o"],key=lambda z:-z[1])[0].split(" ")[0] for x in o for q in x["q"]).most_common())
if __name__=="__main__":
    q=sys.argv[1]
    if q=="3b":
        g=lambda ids:[y for i in ids for y in cand(f"out/b3_{i}_*.jsonl")]
        X={k:g(v) for k,v in dict(a=["c1","c2","c6"],b=["c3","c4","c5"],c=["i1","i4","i6"],d=["i2","i3","i5"]).items()}
        g2=pega(X["a"]+X["b"],50,errou,3,3)+pega(X["c"]+X["d"],50,errou,3,3); salva("3bet-5",g2,55)
        for n,k in enumerate("abcd"): salva(f"3bet-{n+1}",cheio(X[k],100),60+n)
    if q=="bw":
        for e in range(1,6): C=cand(f"out/bw{e}_*.jsonl"); salva(f"bw-{e}",cheio(C,20,1),80+e)
    if q=="df": salva("def-1",cheio(cand("out/df_*.jsonl"),100,2),95)
