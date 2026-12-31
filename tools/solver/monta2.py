import pickle,sys,glob,random,collections,json,os
from drill import *
G2={"TT","AQs","AJs","KQs","AKo"}
usados=set()
C={}
def carr(pat,lim=.7):
    r=[]
    for fn in sorted(glob.glob(pat)):
        if fn not in C:
            pk=f"cache/{os.path.basename(fn)}.{lim}.pk"
            if os.path.exists(pk): C[fn]=pickle.load(open(pk,"rb"))
            else: C[fn]=limpas(fn,lim)[1]; pickle.dump(C[fn],open(pk,"wb"))
            for x in C[fn]:
                e=x["q"][-1]
                if e["_eq"]<.03: x["nota"]-=.5
            C[fn].sort(key=lambda x:-x["nota"])
        r.append(C[fn])
    return r
def pega(P,n,filtro=lambda x:True):
    out=[]; cc=[collections.Counter() for _ in P]; cl=[collections.Counter() for _ in P]
    for lc,ll in ((1,1),(1,3),(2,3),(2,5),(3,8),(5,20)):
        mais=True
        while mais and len(out)<n:
            mais=False
            for i,z in enumerate(P):
                if len(out)>=n: break
                for x in z:
                    k=(x["_fn"],tuple(x["h"]),tuple(x["b"]))
                    if k in usados or cc[i][x["cl"]]>=lc or cl[i][x["_ln"]]>=ll or not filtro(x): continue
                    usados.add(k); cc[i][x["cl"]]+=1; cl[i][x["_ln"]]+=1; out.append(x); mais=True; break
    return out
def errou(x):
    m=x["q"][0]["m"].split(",")[0].split(" e ")[0]
    return x["cl"] in G2 and (m.startswith(("carta alta","ás alto")) or (x["cl"]=="TT" and m.startswith("par na mão")))
def ordena(L,seed):
    r=random.Random(seed); r.shuffle(L); o=[]
    while L:
        j=next((i for i,x in enumerate(L) if all(x["_f"]!=y["_f"] for y in o[-3:])),0); o.append(L.pop(j))
    return o
def salva(arq,L,seed):
    ix=[]; L=ordena(L,seed)
    for i,x in enumerate(L):
        d=doc(x["_M"],x["_H"],x,f"sv-{arq}-{i+1:03d}","solver"); json.dump(d,open(f"{OUT}/{d['id']}.json","w"),ensure_ascii=False,separators=(",",":")); ix.append(d["id"])
    json.dump(ix,open(f"{OUT}/solver/{arq}.json","w")); print(arq,len(L),"perguntas",sum(len(json.load(open(f'{OUT}/{a}.json'))["perguntas"]) for a in ix),"flops",len({x["_f"] for x in L}),"classes",len({x["cl"] for x in L}),flush=True)
def principal():
    for f in glob.glob(OUT+"/sv-*.json")+glob.glob(OUT+"/solver/*.json"): os.remove(f)
    b=lambda ids:[y for i in ids for y in carr(f"out/b3_{i}_*.jsonl",.5)]
    ch_=b(["c1","c2","c6","c3","c4","c5"]); ic=b(["i1","i4","i6","i2","i3","i5"])
    salva("3bet-5",pega(ch_,50,errou)+pega(ic,50,errou),5)
    for n,ids in enumerate((["c1","c2","c6"],["c3","c4","c5"],["i1","i4","i6"],["i2","i3","i5"])): salva(f"3bet-{n+1}",pega(b(ids),100),10+n)
    for e in range(1,6): salva(f"bw-{e}",pega(carr(f"out/bw{e}_*.jsonl"),20),20+e)
    salva("def-1",pega(carr("out/df_*.jsonl"),100),30)

if __name__=="__main__": principal()
