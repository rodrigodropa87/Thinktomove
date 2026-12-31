import re,glob,json,random,collections,os
import monta2; from monta2 import *
CURSOS=dict(b3=1)
def dif(x):
    """quanto menor o erro entre a melhor e a segunda, mais difícil"""
    g=[]
    for q in x["q"]:
        e=[o[1]*10/q["_P"] for o in q["o"] if not o[2]]
        if e: g.append(min(min(e),.4))
    return sum(g)/len(g) if g else .4
def tema(x):
    c=[]
    for q in x["q"]:
        r=[o[1]*10/q["_P"] for o in q["o"] if not o[2]]
        if not r: continue
        a=q["_e"]["d"][q["k"]][0]; e=q["_eq"]; dr="draw" in q["m"] or "gutshot" in q["m"] or "aberta" in q["m"]
        t=("projeto contra aposta" if dr and a=="C" else "pagar ou largar") if q["_fal"] and a in "CF" else "apostar por valor" if a in "BRA" and e>=.6 else ("apostar com projeto" if dr else "a hora do blefe") if a in "BRA" and e<.45 else None
        if t: c.append((min(max(r),.5)+(.1 if q["r"]!="Flop" else 0),t))
    return max(c)[1] if c else "a mão inteira"
def grava(pre,L,seed,nivel=None,fmt=None,ini=1):
    r=[]; L=ordena(L,seed)
    for i,x in enumerate(L):
        n=nivel or ("Difícil" if dif(x)<.09 else "Médio")
        d=doc(x["_M"],x["_H"],x,f"sv-{pre}-{i+ini:03d}","solver"); d["nivel"]=n; d["titulo"]+=": "+tema(x); del d["oculta"]; d["mesa"]+=f" · Nível {n.lower()}"
        json.dump(d,open(f"{OUT}/{d['id']}.json","w"),ensure_ascii=False,separators=(",",":"))
        m=dict(id=d["id"],titulo=d["titulo"],pergunta=f"A mão inteira, do pré-flop ao river: {len(d['perguntas'])} decisões.",nivel=n,data="2026-12-20",rua="Mão inteira",solver=1)
        if fmt: m["fmt"]=fmt
        r.append((m,d))
    return r
def P(*pats,lim=.7): return [y for p in pats for y in carr(p,lim)]
if __name__=="__main__":
    monta2.principal()
    N=[]; k5=lambda L:L[:len(L)//5*5]
    T3=P("out/b3_c[1-4]_*.jsonl",lim=.5); T3c=P("out/b3_c[56]_*.jsonl",lim=.5); IC=P("out/b3_i*_*.jsonl",lim=.5)
    MT=P("out/s_s[12367]_*.jsonl","out/df_*.jsonl"); mt=[z for z in MT if z and SC[z[0]["c"]]["ante"]]; CA=P("out/s_s[45]_*.jsonl")+[z for z in P("out/df_*.jsonl") if z and not SC[z[0]["c"]]["ante"]]
    HUT=P("out/hu_h[12]_*.jsonl"); HUC=P("out/hu_h[34]_*.jsonl"); KS=P("out/k_k[12]_*.jsonl"); KP=P("out/k_k[34]_*.jsonl"); B=P("out/bw*_*.jsonl")
    # formatos
    for pre,pool,n,f in (("hut",HUT,60,"hutorneio"),("huc",HUC,60,"hucash"),("sho",KS,60,"short"),("spi",KP,60,"spin"),("bwf",B,60,"blindwar"),("six",CA+T3c,60,"sixmax"),("cas",T3c+CA,60,"cash"),("tor",mt+T3,80,"torneio"),("com",mt+CA+B,50,"completa")):
        N+=grava(pre,k5(pega(pool,n)),hash(pre)%97 if 0 else sum(map(ord,pre)),fmt=f)
    # séries
    S=pega(mt+CA+B+HUT+HUC,360); S.sort(key=dif); h=len(S)//10*5
    N+=grava("d",S[:h],71,"Difícil"); N+=grava("m",S[h:h*2],72,"Médio"); N+=grava("a",k5(pega(IC+T3+T3c,120)),73,"Avançado")
    p=OUT+"/lista.json"; L=[{k:v for k,v in m.items() if not(m.get("antiga") and k in("antiga","oculta"))} for m in json.load(open(p)) if not m["id"].startswith("sv-")]
    trocados={m["fmt"] for m,_ in N if m.get("fmt")}; ep={}; oc=0
    for m in L:
        if m.get("oculta") or m["nivel"]=="Fácil" or re.match(r"(g\d|curso-)",m["id"]): continue
        if (m.get("fmt") in trocados) if m.get("fmt") else not re.match(r"(fm|cl|dinho)",m["id"]): m["oculta"]=True; m["antiga"]=1; oc+=1
        elif not m.get("fmt"): m["nivel"]="Avançado"
    novos=[m for m,_ in N]; json.dump(novos+L,open(p,"w"),ensure_ascii=False,separators=(",",":"))
    D={m["id"]:d for m,d in N}
    for n in ("Médio","Difícil","Avançado"):
        X=[m for m in novos+L if m["nivel"]==n and not m.get("fmt") and not m.get("oculta") and not re.match(r"(g\d|curso-)",m["id"])]
        for i in range(0,len(X)//5*5,5):
            d=D.get(X[i]["id"])
            if d: ep[X[i]["id"]]=[f"{d['titulo'].split(' contra')[0]}",d["cartas"]]
        print(n,len(X),"mãos",len(X)//5,"episódios")
    open(OUT+"/series.js","w").write("/* Episódios das séries: 1ª mão da prova -> [nome, cartas]. Gerado por tools/solver/serie.py */\nwindow.EPIS="+json.dumps(ep,ensure_ascii=False,separators=(",",":"))+";\n")
    c=collections.Counter(m.get("fmt","série "+m["nivel"]) for m in novos); print(collections.Counter(m["titulo"].split(": ")[1] for m in novos)); print(len(novos),"novas",dict(c),"ocultadas",oc)
