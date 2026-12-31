import json,glob,collections
P=collections.Counter(); S=collections.Counter(); T=collections.Counter(); sm=collections.Counter(); inc=0
for f in glob.glob('/home/claude/repo/site/maos/sv-*.json'):
    for q in json.load(open(f))["perguntas"]:
        o=[x[1] for x in q["opcoes"]]; k=o.index(10); t=q["pergunta"].split("\n")[-1][:24]; T[t]+=1; P[t,k]+=1; S[tuple(sorted(o)[-5:])]+=1
        if t.startswith("Qual estr"):
            u=[x[0].startswith("Sempre") for x in q["opcoes"]]; sm[sum(u),u[k]]+=1
for t in T: print(t,T[t],[P[t,i] for i in range(7)])
print("pesos",S.most_common(5)); print("(quantos Sempre, certa é Sempre)",dict(sm))
