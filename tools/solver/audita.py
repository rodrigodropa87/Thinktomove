import json,glob,re,collections,sys
import os
OUT=os.environ.get("TTM_OUT","/home/claude/repo/site/maos")+"/"; bad=0; n=0; cf=collections.Counter(); N=0
P9=["UTG","UTG+1","MP","LJ","HJ","CO","BTN","SB","BB"]
for f in sorted(glob.glob(OUT+(sys.argv[1] if len(sys.argv)>1 else "sv-*.json"))):
    d=json.load(open(f)); N+=1; POS=P9[9-d["jogadores"]:]; st={p:d["stacks"].get(p,d["stacks"].get("*")) for p in POS}; inv={p:0 for p in POS}; pot=[0]
    def put(p,to): a=min(to-inv[p],st[p]); inv[p]+=a; st[p]-=a; pot[0]+=a
    put("SB",.5); put("BB",1); mx=1; e=[]
    if d.get("anteBB"): st["BB"]-=1; pot[0]+=1
    v=set(); cartas=list(d["cartas"])
    for a in d["acoes"]:
        if "rua" in a: inv={p:0 for p in POS}; mx=0; cartas+=a["cartas"]; continue
        if a["a"]=="mostra": cartas+=a["cartas"]
        if a["a"]=="pensa":
            q=d["perguntas"][a["q"]]; v.add(a["q"]); n+=1; m=re.search(r"Pote de ([\d,]+) bb",q["pergunta"]); cf[len(q["opcoes"])]+=1
            if abs(float(m[1].replace(",","."))-pot[0])>.11: e.append(f"pote {m[1]}x{pot[0]:.1f}")
            t=re.search(r"Faltam? ([\d,]+)(?: bb)? para pagar",q["pergunta"])
            if t and abs(float(t[1].replace(",","."))-(min(mx,inv[d['hero']]+st[d['hero']])-inv[d["hero"]]))>.11: e.append("faltam "+t[1])
            if [o[1] for o in q["opcoes"]].count(10)!=1: e.append("dez != 1")
            if len(q["opcoes"])!=7: e.append("não são 7")
            if any(not o[2] or o[1]<0 for o in q["opcoes"]): e.append("opção vazia")
            if len({o[0] for o in q["opcoes"]})!=len(q["opcoes"]): e.append("opção repetida")
        elif a["a"]=="call": put(a["p"],min(mx,inv[a["p"]]+st[a["p"]]))
        elif a["a"] in("raise","bet"): put(a["p"],a["to"]); mx=max(mx,a["to"])
    if len(v)!=len(d["perguntas"]): e.append("pergunta fora")
    if {"Pré-flop","Flop","Turn","River"}-{q["rua"] for q in d["perguntas"]}: e.append("rua faltando")
    if min(st.values())<-.01: e.append("stack")
    if len(set(cartas))!=len(cartas): e.append("carta repetida")
    if e: bad+=1; print(f.split("/")[-1],e[:4])
print(N,"mãos",n,"perguntas; com problema",bad,dict(cf))
