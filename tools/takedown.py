# Gera /takedown.html (Treino Personal Dropa: Bluff River). Todos os numeros saem daqui.
import json,itertools,re,os
D=os.path.dirname(os.path.abspath(__file__));S="♠♥♦♣";sm=dict(zip("shdc",S))
def br(x,n=1):
    s=f"{x:.{n}f}".rstrip("0").rstrip(".") if n else f"{x:.0f}"
    return ("0" if s in("-0","") else s).replace(".",",")
pc=lambda x:br(100*x)+"%"
sg=lambda x:("+" if x>0.049 else "−" if x<-0.049 else "")+br(abs(x))+" bb"
C=lambda s:[c[:-1].replace("T","10")+sm[c[-1]] for c in s.split()]
def combos(spec,dead):
    out=set()
    for t in spec.split():
        cl,_,su=t.partition(":");a,b=cl[0],cl[1];m=cl[2:]
        for x in "shdc":
            for y in "shdc":
                if a==b and x>=y: continue
                if su and x+y!=su: continue
                if m=="s" and x!=y or m=="o" and x==y: continue
                k=frozenset((a+x,b+y))
                if len(k)==2 and not k&dead: out.add(k)
    return len(out)
def rng(G,hero,board):
    d=set((hero+" "+board).split());return [(n,combos(s,d),f) for n,s,f in G]
need=lambda P,B:B/(P+B)
ev=lambda P,B,f:f*P-(1-f)*B
Q=[]
def q(tema,pos,hero,board,hist,streets,pot,perg,ops,porque,bet=None,ganha=None,tab=None):
    assert abs(sum(streets)-pot)<1e-9,(len(Q)+1,sum(streets),pot)
    cs=((hero or "")+" "+board).split();assert len(set(cs))==len(cs)
    assert len(ops)==5 and sum(o[1] for o in ops)==1,(len(Q)+1,ops);assert len({o[0] for o in ops})==5,ops
    Q.append(dict(t=tema,p=pos,h=C(hero) if hero else [],b=C(board),c=hist,pot=br(pot),q=perg,o=ops,w=porque,r=[bet,ganha if ganha else pot] if bet else None,g=tab))
def nums(certo,why,errs):return [[certo,1,why]]+[[a,0,b] for a,b in errs]

H0="Cash 100 bb. LJ, CO e BTN dão limp, você dá check no BB. Flop: LJ aposta 3, CO e você pagam. Turn: LJ aposta 7, só você paga. River: você errou o flush e a sequência."
for B,x in((10,"26,7%"),(15,"35,3%")):
    P=27.5;assert pc(need(P,B))==x
    q("A conta","BB","8s 7s","9s 6d 2s Kh 3c",H0,[4.5,9,14],P,f"O pote tem 27,5 bb e você blefa {B} bb. Quantas vezes o LJ precisa largar para você empatar?",
      nums(x,f"{B} ÷ (27,5 + {B}) = {x}. Acima disso, o blefe dá lucro.",[(pc(B/P),f"Você dividiu {B} só pelos 27,5 do pote. Falta somar a sua aposta embaixo."),(pc(B/(P+2*B)),f"Essa é a conta do LJ para pagar: {B} ÷ (27,5 + {B} + {B}). A do blefe não soma o call dele."),(pc(1-need(P,B)),"Esse é o contrário: quantas vezes ele pode pagar e você ainda empatar."),("50%","50% só quando a aposta é do tamanho do pote. Aqui ela é menor.")]),
      f"Você arrisca {B} para ganhar 27,5. Com aposta menor, ele precisa largar menos vezes. Os 20 da prova pediam 42,1%.",B)
P,B=40,60
q("A conta","SB","Jd Td","Qs 9c 4h 4s 2d","Cash 150 bb. Você abre 3,5 no SB, BB paga. Flop: você aposta 4,5, ele paga. Turn: você aposta 12, ele paga. River: a sequência não veio.",[7,9,24],P,"Pote de 40 bb. Você faz overbet de 60 bb. Quantas vezes o BB precisa largar?",
  nums("60%","60 ÷ (40 + 60) = 60%.",[("37,5%","60 ÷ 160 são as pot odds dele para pagar, não a conta do seu blefe."),("40%","40% é quanto ele precisa defender. Largar é o que sobra: 60%."),("66,7%","40 ÷ 60 não responde nada aqui. Em cima vai a aposta: 60. Embaixo, pote mais aposta: 100."),("75%","Alto demais. 75% só com aposta de 3 vezes o pote: 120 ÷ 160.")]),
  "No overbet você arrisca mais do que pode ganhar. Por isso precisa de fold em mais da metade das vezes.",B)
P=30
q("A conta ao contrário","BTN","6h 5h","Kh 8h 3s Jc 2d","MTT, ante de 1 bb. Você abre 2,25 no BTN, BB paga. Flop: aposta 3, call. Turn: aposta 9, call. River: o flush não veio e o BB dá check.",[6,6,18],P,"Pote de 30 bb. Você acha que o BB larga 40% das vezes para qualquer tamanho. Qual é a maior aposta que ainda empata?",
  nums("20 bb","20 ÷ (30 + 20) = 40%. Exatamente o que ele larga.",[("12 bb","12 é 40% do pote. Pede só 28,6% de fold: dá lucro, mas não é o limite."),("15 bb","15 ÷ 45 = 33,3%. Ainda sobra espaço para apostar mais."),("25 bb","25 ÷ 55 = 45,5%. Ele larga 40%, então você perde."),("30 bb","Do tamanho do pote pede 50% de fold. Faltam 10 pontos.")]),
  "Conta inversa: pote × fold ÷ call. Aqui, 30 × 40 ÷ 60 = 20.",20)
q("Escolha do tamanho","BB","7c 6c","Tc 5c 4d Kd As","Cash 150 bb. SB abre 3,5, você paga no BB. Flop: SB dá check, você aposta 3,5, ele paga. Turn: check, você aposta 8, ele paga. River: SB dá check.",[7,7,16],30,"Pote de 30 bb. Pelo que você viu, o SB larga 30% contra 10 bb, 45% contra 20, 52% contra 30 e 58% contra 45. O que dá mais lucro?",
  [["Apostar 20 bb",1,f"45% × 30 − 55% × 20 = {sg(ev(30,20,.45))}. O maior da lista."],["Apostar 10 bb",0,f"30% × 30 − 70% × 10 = {sg(ev(30,10,.30))}. Lucra, mas menos que 20."],["Apostar 30 bb",0,f"52% × 30 − 48% × 30 = {sg(ev(30,30,.52))}. O fold subiu pouco para o tanto a mais que você arrisca."],["Apostar 45 bb",0,f"58% × 30 − 42% × 45 = {sg(ev(30,45,.58))}. É o que mais faz largar, e perde dinheiro."],["Check",0,"0 bb. Com 7 alto você nunca ganha no showdown, e havia aposta com lucro."]],
  "Fazer largar mais vezes não é o objetivo. O objetivo é o lucro: o que você ganha nos folds menos o que perde nos calls.",20)
# 6
G=[("KQ, KJs e KTs","KQ KJs KTs",0),("Trincas de 8 e de 5","88 55",0),("JJ, TT, 99, 77 e 66","JJ TT 99 77 66",1),("A8s e 98s","A8s 98s",1)]
he,bo="Jh Th","Ks 8h 5h 2c 4d";R=rng(G,he,bo);N=sum(r[1] for r in R);F=sum(r[1] for r in R if r[2]);f=F/N;P,B=40,30;e=ev(P,B,f);print(6,R,N,F,f,e)
q("Contar combos","SB",he,bo,"Cash 100 bb. BTN abre 2,5, você dá 3-bet para 11 no SB, ele paga. Flop: você aposta 8,5, call. Turn: os dois dão check. River: você errou tudo.",[23,17],P,"Pote de 40 bb. O range dele está na tabela. Quanto lucra, em média, um blefe de 30 bb?",
  nums(sg(e),f"Ele larga {F} de {N} combos = {pc(f)}. {pc(f)} × 40 − {pc(1-f)} × 30 = {sg(e)}.",[(sg(f*P),"Você só somou o que ganha nos folds. Falta tirar os 30 bb perdidos quando ele paga."),(sg(ev(P,B,1-f)),"Você trocou os combos que largam pelos que pagam."),(sg(ev(P,B,.5)),"Isso seria com 50% de fold. Pares são 6 combos cada, menos os que você bloqueia: conte de novo."),("0 bb",f"Zero seria com {pc(need(P,B))} de fold. Ele larga mais que isso.")]),
  f"O blefe precisa de {pc(need(P,B))} e tem {pc(f)}. O seu J e o seu 10 tiram combos de JJ e TT, que largariam. Mesmo assim passa.",B,tab=R)
P,B=24,18;n=60*need(P,B)
q("Contar combos","HJ","Qc Jc","Ks 9c 3c 6d 2h","MTT, ante de 1 bb. Você abre 2,25 no HJ, BB paga. Flop: aposta 2,5, call. Turn: aposta 6,5, call. River: flush e sequência não vieram, BB dá check.",[6,5,13],P,"Pote de 24 bb, aposta de 18 bb. O BB chega ao river com 60 combos. Quantos precisam largar para o blefe dar lucro?",
  nums("26 combos",f"18 ÷ 42 = {pc(need(P,B))}. De 60 combos, dá {br(n)}. O primeiro número inteiro com lucro é 26.",[("18 combos","18 é o tamanho da aposta, não uma quantidade de mãos. 18 de 60 dá só 30%."),("20 combos","20 de 60 são 33,3%, a conta de meio pote. Aqui a aposta é de 3/4."),("30 combos","30 dá lucro, mas não é o mínimo. 50% é a conta da aposta do tamanho do pote."),("35 combos","Isso é perto de quantos podem pagar (34), não de quantos precisam largar.")]),
  "Na mesa, transforme a porcentagem em mãos: “preciso que 26 das 60 larguem”. Aí você procura quais são.",B)
def cand(num,tema,pos,bo,hist,st,P,B,G,H,perg,ct,ex):
    T=[]
    for h,nota in H:
        R=rng(G,h,bo);N=sum(r[1] for r in R);F=sum(r[1] for r in R if r[2]);T.append((F/N,h,F,N,nota))
    T.sort(reverse=True);print(num,[(round(t[0],4),t[1],t[2],t[3]) for t in T]);assert T[0][0]-T[1][0]>.012
    base=[(n,combos(s,set(bo.split())),f) for n,s,f in G]
    q(tema,pos,None,bo,hist,st,P,perg,[["".join(C(h)[0:1])+" "+C(h)[1],int(i==0),f"Ele larga {F} de {N} combos = {pc(x)}. {nota}"] for i,(x,h,F,N,nota) in enumerate(T)],ex(T),B,tab=base)
cand(8,"Bloqueadores","BTN","Kh Th 5c 2d 7h","MTT, ante de 1 bb. Você abre 2,25 no BTN, BB paga. Flop: aposta 3, call. Turn: aposta 12, call. River: bateu o flush de copas, BB dá check.",[6,6,24],36,24,
 [("Flush com o A♥: AQ, AJ, A9, A8, A6, A5, A4 e A3","A9:hh A8:hh A6:hh A5:hh A4:hh A3:hh AQ:hh AJ:hh",0),("Outros flushes: QJ, J9, 98, 86 e 65","QJ:hh J9:hh 98:hh 86:hh 65:hh",0),("Dois pares: KT e K5s","KT K5s",0),("KQ, KJ e K9s","KQo KJo KQs KJs K9s",1),("QTs, JTs e T9s","QTs JTs T9s",1)],
 [("Ah Qs","O A♥ tira do range dele todos os flushes com ás. São mãos que pagariam."),("As Qs","A Q tira KQ e QTs, que largariam, e não bloqueia nenhum flush com ás."),("Qh Js","Tira só dois flushes, e ainda tira KQ, KJ, QTs e JTs, que largariam."),("Js 9s","Não bloqueia flush nenhum e tira KJ, K9s, JTs e T9s, que largariam."),("9c 8c","Não muda quase nada. Sem copas na mão, os flushes dele continuam todos lá.")],
 "Pote de 36 bb. Você quer representar o flush com 24 bb. O range dele está na tabela. Com qual mão ele larga mais vezes?",0,
 lambda T:f"A aposta de 24 pede {pc(need(36,24))} de fold. O melhor blefe bloqueia quem paga e deixa solto quem larga.")
cand(9,"Bloqueadores","SB","Qs 9s 4d 2h Kc","Cash 150 bb. Você abre 3,5 no SB, BB paga. Flop: aposta 3,5, call. Turn: aposta 10, call. River: o flush de espadas não veio.",[7,7,20],34,17,
 [("Projetos de ♠ que erraram: A8, A7, A6, A5, A3, T8, 87, 86, 76, 75 e 65","A8:ss A7:ss A6:ss A5:ss A3:ss 87:ss 86:ss 76:ss 75:ss 65:ss T8:ss",1),("9x: A9, T9s e 98s","A9 T9s 98s",1),("77, 66 e A4s","77 66 A4s",1),("QJ e QT","QJ QT",0),("KJ, KTs e K8s","KJ KTs K8s",0),("Sequência: JT","JTs JTo",0)],
 [("Th 8h","O 10 tira QT, KTs e JT, que pagariam. E não tem espadas: os projetos que ele larga continuam lá."),("7h 6h","Não bloqueia os projetos, mas tira 77 e 66, que largariam, e ninguém que paga."),("As 3s","O A♠ tira cinco projetos que ele largaria. É o blefe mais intuitivo e um dos piores."),("8s 7s","Você segura justamente as espadas que fariam ele largar."),("6s 5s","Tira seis projetos que largariam e nenhuma mão que paga.")],
 "Pote de 34 bb, blefe de 17 bb. O range dele está na tabela. Com qual destas mãos ele larga mais vezes?",0,
 lambda T:f"A aposta de 17 pede {pc(need(34,17))} de fold. Armadilha clássica: o seu projeto que errou bloqueia os projetos dele que erraram. Essas são as mãos que largam.")
P,B=50,35;f=.55
q("Lucro do blefe","SB","Ac 5c","Kd 9c 7c 7h 2s","Cash 100 bb. BTN abre 2,5, você dá 3-bet para 11 no SB, ele paga. Flop: você aposta 13,5, call. Turn: check, check. River: o flush não veio.",[23,27],P,"Pote de 50 bb. Você blefa 35 bb e o BTN larga 55% das vezes. Quando ele paga, você perde. Qual é o lucro médio?",
  nums(sg(ev(P,B,f)),"55% × 50 = 27,5. 45% × 35 = 15,75. 27,5 − 15,75 = 11,75, ou quase 11,8.",[("+27,5 bb","Só a parte que ganha. Falta tirar os 15,75 que você perde nos calls."),("+15 bb","50 − 35 não é lucro: você nunca ganha o pote e perde a aposta na mesma mão."),("+3 bb","Você trocou as porcentagens: 45% × 50 − 55% × 35 dá +3,25."),("−7,5 bb","Você tirou os 35 inteiros de 27,5. Só perde os 35 em 45% das vezes.")]),
  f"Precisava de {pc(need(P,B))} e ele larga 55%. Cada ponto acima do empate vale (50 + 35) ÷ 100 = 0,85 bb.",B)
P,B=20,30;f=.58
q("Lucro do blefe","CO","Js Th","Ah 9d 8c 3s 3d","MTT, ante de 1 bb. Você abre 2,25 no CO, BB paga. Flop: aposta 2, call. Turn: aposta 5, call. River: a sequência não veio, BB dá check.",[6,4,10],P,"Pote de 20 bb. Você pensa em overbet de 30 bb e acha que ele larga 58%. O que está certo?",
  [["O blefe perde 1 bb em média",1,"58% × 20 − 42% × 30 = 11,6 − 12,6 = −1 bb."],["O blefe lucra 11,6 bb",0,"Você só contou os folds. Nos calls, perde 42% × 30 = 12,6."],["O blefe lucra, porque ele larga mais da metade",0,"Mais da metade só basta até a aposta do tamanho do pote. Aqui precisa de 60%."],["O blefe empata",0,"Empata com 60%. Faltam 2 pontos."],["O blefe perde 12,6 bb",0,"Você só contou os calls. Faltou somar os 11,6 dos folds."]],
  "Ele larga na maioria das vezes, e o blefe ainda perde. A pergunta nunca é “larga muito?”, é “larga mais que o necessário?”.",B)
P,B=40,20
q("Check ou blefe","SB","Ad Jd","Kc 8d 6d 6s 2c","Cash 150 bb. Você abre 3,5 no SB, BB paga. Flop: aposta 4,5, call. Turn: aposta 12, call. River: o flush não veio.",[7,9,24],P,"Pote de 40 bb. Se você der check, o BB sempre dá check e o seu ás alto ganha 20% das vezes. Se apostar 20 bb, ele larga 45% e só paga com mão melhor. O que rende mais?",
  [["Check",1,"20% × 40 = +8 bb. O blefe rende 45% × 40 − 55% × 20 = +7 bb."],["Apostar 20, porque 45% é mais que 33,3%",0,"A aposta lucra 7, é verdade. Mas o check já vale 8. O blefe precisa ganhar do check, não de zero."],["Apostar 20, porque rende 18 bb",0,"18 é só a parte dos folds. Tirando 55% × 20 = 11, sobram 7."],["Check, porque a aposta perde dinheiro",0,"A resposta é check, mas o motivo está errado: a aposta ganha 7. Ela só ganha menos que os 8 do check."],["Tanto faz, os dois empatam",0,"São 8 contra 7. Empatariam com 46,7% de fold."]],
  "A fórmula do empate compara o blefe com zero. Se a sua mão ganha às vezes no showdown, compare com o que o check já vale.",B)
P,B=30,15;f=.65*.65
q("Contra dois","BTN","Qd Jd","Ts 9d 4d 2c 3h","Cash 100 bb. Você abre 2,5 no BTN, SB e BB pagam. Flop: aposta 2,5, os dois pagam. Turn: aposta 5, os dois pagam. River: você errou tudo, os dois dão check.",[7.5,7.5,15],P,"Pote de 30 bb. Você blefa 15 bb. Cada um larga 65% das vezes, sem depender do outro. O blefe dá quanto?",
  nums(sg(ev(P,B,f)),f"Os dois largam juntos em 65% × 65% = {br(100*f,2)}%. {br(100*f,2)}% × 30 − {br(100*(1-f),2)}% × 15 = {sg(ev(P,B,f))}.",[(sg(ev(P,B,.65)),"Você usou 65%, como se fosse um só adversário."),(sg(ev(P,B,.35)),"Você usou 35%. A chance de os dois largarem é 65% × 65%."),("0 bb","Empataria com 33,3% de fold dos dois juntos. Você tem 42,25%."),(sg(f*P),"Só a parte que ganha. Falta tirar os 15 bb perdidos quando alguém paga.")]),
  "Contra dois, multiplique as chances de fold. 65% de cada um parece muito e vira 42%.",B)
q("Contra dois","HJ","Ks Qs","Js 8s 5h 2d 4c","MTT, ante de 1 bb. Você abre 2 no HJ, CO e BB pagam. Flop: aposta 2,5, os dois pagam. Turn: aposta 5, os dois pagam. River: o flush não veio, BB dá check.",[7.5,7.5,15],30,"Pote de 30 bb. Você blefa 30 bb. Os dois largam com a mesma frequência. Quanto cada um precisa largar para você empatar?",
  nums("70,7%","Precisa que os dois larguem em 50%. 70,7% × 70,7% = 50%.",[("50%","50% de cada um dá só 25% dos dois juntos. Você perderia muito."),("25%","Isso é 50% dividido por dois. A chance se multiplica, não se divide."),("60%","60% × 60% = 36%. Ainda longe dos 50%."),("81%","81% × 81% = 65,6%. Dá lucro, mas passa do empate.")]),
  "Blefar o pote contra dois pede que cada um largue mais de 7 em cada 10. Por isso se blefa menos em pote com vários.",30)
P,V,B=30,15,50
q("Raise de blefe","BTN","Ah 4h","Kh Jh 6s 6c Td","MTT, ante de 1 bb. Você abre 2,25 no BTN, BB paga. Flop: aposta 3, call. Turn: aposta 9, call. River: o flush não veio e o BB sai apostando 15.",[6,6,18],P,"Pote de 30 bb e ele apostou 15. Você dá raise para 50 bb. Quantas vezes ele precisa largar?",
  nums(pc(50/95),"Você arrisca 50 para ganhar 30 + 15 = 45. 50 ÷ 95 = 52,6%.",[("62,5%","50 ÷ 80 esquece os 15 que ele já colocou. Eles também são seus se ele largar."),("43,8%","35 ÷ 80 usa só a diferença do raise. Você arrisca os 50 inteiros."),("47,4%","45 ÷ 95 é o contrário: quantas vezes ele pode continuar."),("33,3%","15 ÷ 45 é a conta da aposta dele, não do seu raise.")]),
  "No raise, o que você ganha é o pote mais a aposta dele. O que arrisca é o total que coloca no river.",50,45)
q("Stack efetivo","CO","9h 8h","Ah Th 7c 2s 2c","MTT, ante de 1 bb. Você abre 2,25 no CO, BB paga. Flop: aposta 4, call. Turn: aposta 11, call. River: você errou tudo. O BB dá check com 24 bb de stack.",[6,8,22],36,"Pote de 36 bb. Você tem 60 bb e dá all-in. O BB só tem 24 bb. Quantas vezes ele precisa largar?",
  nums("40%","Você só arrisca 24, o stack dele. 24 ÷ (36 + 24) = 40%.",[("62,5%","60 ÷ 96 usa o seu stack. Os 36 que sobram voltam para você."),("28,6%","24 ÷ 84 são as pot odds dele para pagar o all-in."),("66,7%","24 ÷ 36 esquece de somar a aposta embaixo."),("60%","É o contrário: ele pode pagar até 60% das vezes.")]),
  "Conta sempre o menor stack. Quem tem mais fichas não arrisca o que o outro não pode ganhar.",24)
P,B=30,20
q("Pensar como ele","SB","6d 5d","Qd 7d 4c Ks 2h","Cash 150 bb. Você abre 3,5 no SB, BB paga. Flop: aposta 3,5, call. Turn: aposta 8, call. River: flush e sequência não vieram.",[7,7,16],P,"Pote de 30 bb, você aposta 20. Quanto do range o BB precisa defender para o seu blefe com 6 alto não dar lucro automático?",
  nums("60%","30 ÷ (30 + 20) = 60%. Se ele defende menos, qualquer mão sua lucra apostando.",[("40%","40% é quanto ele pode largar. Defender é o resto."),("28,6%","20 ÷ 70 é a equidade que uma mão precisa para pagar. Não é quanto do range defende."),("66,7%","20 ÷ 30 esquece a aposta embaixo da conta."),("50%","50% é contra aposta do tamanho do pote.")]),
  "Esse número é o MDF: a defesa mínima. É a sua conta vista do outro lado: 40% de fold + 60% de defesa = 100%.",B)
q("Valor e blefe","BTN","7s 6s","Kd Ts 5s 3h Jc","MTT, ante de 1 bb. Você abre 2,25 no BTN, BB paga. Flop: aposta 3, call. Turn: aposta 9, call. River: flush não veio, BB dá check.",[6,6,18],30,"Você aposta 20 num pote de 30, com 28 combos de valor. Quantos combos de blefe deixam o BB indiferente entre pagar e largar?",
  nums("11 combos","Ele precisa de 20 ÷ 70 = 28,6% para pagar. 11 blefes em 39 combos = 28,2%.",[("8 combos","8 ÷ 36 = 22,2%. Blefe de menos: ele larga tudo que só ganha de blefe."),("19 combos","19 ÷ 47 = 40,4%. Você usou os 40% do seu empate. A conta aqui é a dele."),("28 combos","Metade blefe, metade valor: ele paga sempre e lucra."),("14 combos","14 ÷ 42 = 33,3%. É a conta da aposta do tamanho do pote.")]),
  "Atalho: blefes = valor × aposta ÷ (pote + aposta). 28 × 20 ÷ 50 = 11,2.",20)
q("Quando não blefar","CO","Jc Tc","Ad Qc 6c 6h 2d","MTT, ante de 1 bb. Você abre 2,25 no CO, BB paga. Flop: aposta 4, call. Turn: aposta 8, call. River: você errou tudo, BB dá check.",[6,8,16],30,"Pote de 30 bb. O BB paga demais: larga 22% contra 10 bb, 28% contra 15, 45% contra 30 e 62% contra 60. O que fazer?",
  [["Check",1,"Nenhum tamanho chega ao empate. Desistir vale 0, e tudo o mais perde."],["Apostar 10 bb",0,f"Precisa de 25% e tem 22%: {sg(ev(30,10,.22))}."],["Apostar 15 bb",0,f"Precisa de 33,3% e tem 28%: {sg(ev(30,15,.28))}."],["Apostar 30 bb",0,f"Precisa de 50% e tem 45%: {sg(ev(30,30,.45))}."],["Apostar 60 bb",0,f"Precisa de 66,7% e tem 62%: {sg(ev(30,60,.62))}."]],
  "Contra quem paga demais, desistir é a jogada. O dinheiro dele vem das suas mãos fortes, com aposta maior.",30)
assert max(ev(30,10,.22),ev(30,15,.28),ev(30,30,.45),ev(30,60,.62))<0
# 20
G=[("TT, 99 e 88: largam contra 20 ou mais","TT 99 88",1),("QQ, AJ, QJs e JTs: pagam 20, largam contra 40","QQ AJ QJs JTs",2),("AK, KJs, K♠Q♠ e K♠10♠: pagam tudo","AK KJs KQ:ss KT:ss",0),("Trincas de J e de 7: pagam tudo","JJ 77",0)]
he,bo="As 5s","Js 7s 2d 4h Kc";R=rng(G,he,bo);N=sum(r[1] for r in R);f1=R[0][1]/N;f2=(R[0][1]+R[1][1])/N
E={20:ev(80,20,f1),40:ev(80,40,f2),60.5:ev(80,60.5,f2)};print(20,R,N,f1,f2,E);assert max(E,key=E.get)==40 and E[40]>1
q("Takedown completo","SB",he,bo,"Cash 100 bb. BTN abre 2,5, você dá 3-bet para 11 no SB, ele paga. Flop: aposta 8,5, call. Turn: aposta 20, call. River: o flush não veio. Restam 60,5 bb.",[23,17,40],80,"Pote de 80 bb. A tabela mostra o que cada parte do range dele faz. O seu ás alto nunca ganha no showdown. Qual é a melhor jogada?",
  [["Apostar 40 bb",1,f"Largam {R[0][1]+R[1][1]} de {N} combos = {pc(f2)}. Lucro de {sg(E[40])}."],["Apostar 20 bb",0,f"Largam só {R[0][1]} de {N} = {pc(f1)}. Resultado: {sg(E[20])}."],["All-in de 60,5 bb",0,f"Largam os mesmos {pc(f2)} da aposta de 40, e você arrisca 20,5 a mais: {sg(E[60.5])}."],["Check e desistir",0,"0 bb. Você deixa na mesa um blefe com lucro."],["Check e pagar se ele apostar",0,"Ás alto não ganha de nenhuma mão da tabela. Pagar só perde mais."]],
  "Ordem do takedown: 1) quem larga? 2) contra qual tamanho? 3) use a menor aposta que derruba essas mãos.",40,tab=R)
assert len(Q)==20
t=open(D+"/takedown.tpl.html",encoding="utf8").read()
open(D+"/../takedown.html","w",encoding="utf8").write(t.replace("/*Q*/[]",json.dumps(Q,ensure_ascii=False,separators=(",",":"))))
