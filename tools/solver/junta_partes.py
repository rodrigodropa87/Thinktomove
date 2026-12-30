import json,glob,collections
from conv import *
o=[]
for cid,nome in (("c1","SB contra BTN, fora de posição (50 bb)"),("c3","BTN contra CO, em posição (50 bb)")):
    A=collections.defaultdict(lambda:[0,0]); n=0
    for f in glob.glob(f"out/sh_{cid}_*.jsonl"):
        M,R,_=carrega(f); n+=1
        for a,b,ev,eq,w in R["root"] if isinstance(R,dict) else R:
            k=cls((a,b)); 
            if a in M["flop"] or b in M["flop"]: continue
            A[k][0]+=ev/M["sp"]*w; A[k][1]+=w
    S={k:v[0]/v[1] for k,v in A.items()}; ks=[k for k in ("AA","KK","QQ","JJ","TT","AKs","AKo","AQs","AQo","AJs","KQs","KQo","A5s","A4s","KTs","JTs","T9s","AJo") if k in S]
    ks.sort(key=lambda k:-S[k]); print(cid,n,[(k,round(100*S[k])) for k in ks]); o.append(dict(nome=nome,l=[[k,round(100*S[k])] for k in ks]))
json.dump(o,open("partes.json","w"))
