# cenários: faixas de referência de pré-flop (não são solver), tamanhos, stacks e ICM
import random, functools, itertools, os, subprocess, sys, json
def icm(st,pay):
    n=len(st)
    @functools.lru_cache(None)
    def go(mask,pl):
        if pl>=len(pay): return (0.0,)*n
        T=sum(st[i] for i in range(n) if mask>>i&1); r=[0.0]*n
        for i in range(n):
            if mask>>i&1 and st[i]>0:
                p=st[i]/T; r[i]+=p*pay[pl]; s=go(mask&~(1<<i),pl+1)
                for j in range(n): r[j]+=p*s[j]
        # quem ficou com 0 leva o último prêmio em aberto entre os vivos
        return tuple(r)
    alive=[i for i in range(n) if st[i]>0]; base=go(sum(1<<i for i in alive),0); r=list(base)
    dead=[i for i in range(n) if st[i]<=0]
    for i in dead:
        k=len(alive); r[i]=pay[k] if k<len(pay) else 0.0
    return r
def tabela(stacks,pay,io,ii,sp,eff,fn):
    """stacks no começo do flop em décimos de bb (já sem o que foi ao pote)"""
    out=[]; q=1.0
    for P,(me,ot) in enumerate(((io,ii),(ii,io))):
        def u(d):
            s=list(stacks); s[me]+=sp/2+d; s[ot]+=sp/2-d
            s=[0 if abs(x)<1e-9 else x for x in s]; return icm(tuple(s),pay)[me]
        b=u(0); k=(u(q)-u(-q))/(2*q)
        W=[(u(sp/2+a)-b)/k for a in range(eff+1)]; L=[(u(-(sp/2+a))-b)/k for a in range(eff+1)]; out+=[W,L]
    open(fn,'w').write('\n'.join(' '.join('%.5f'%x for x in v) for v in out)); return out
R3SB="JJ+,TT,99:0.5,AQs+,AJs,ATs:0.6,A9s:0.3,A5s,A4s:0.8,A3s:0.4,KQs,KJs:0.7,KTs:0.5,QJs:0.5,QTs:0.3,JTs:0.5,T9s:0.3,AKo,AQo,AJo:0.4,KQo:0.4"
R3IP="QQ+,JJ,TT:0.6,AKs,AQs:0.7,AJs:0.5,A5s,A4s:0.7,A3s:0.4,KQs:0.5,KJs:0.5,KTs:0.4,QJs:0.3,JTs:0.3,T9s:0.2,AKo,AQo:0.6,AJo:0.2,KQo:0.3"
R3BB="QQ+,JJ,TT:0.7,AKs,AQs,AJs:0.6,ATs:0.4,A5s,A4s:0.7,A3s:0.4,KQs:0.7,KJs:0.4,K9s:0.2,QTs:0.3,JTs:0.4,T9s:0.3,87s:0.2,76s:0.2,AKo,AQo:0.6,AJo:0.2,KQo:0.4"
CBTN="JJ:0.6,TT:0.8,99,88,77,66:0.8,55:0.6,44:0.4,AQs:0.7,AJs,ATs,A9s,A8s:0.6,A7s:0.3,A5s:0.5,KQs,KJs,KTs,K9s:0.5,QJs,QTs,Q9s:0.5,JTs,J9s:0.6,T9s,98s:0.8,87s:0.7,76s:0.6,65s:0.5,AQo:0.7,AJo:0.7,ATo:0.2,KQo:0.7,KJo:0.2"
CCO="JJ:0.6,TT:0.9,99,88,77,66:0.7,55:0.5,AQs:0.7,AJs,ATs,A9s:0.5,A5s:0.3,KQs,KJs,KTs:0.8,QJs,QTs:0.7,JTs,T9s:0.8,98s:0.6,87s:0.5,76s:0.4,AQo:0.8,AJo:0.4,KQo:0.6"
CLJ="JJ:0.7,TT,99,88,77:0.8,66:0.5,55:0.3,AKs:0.2,AQs:0.8,AJs,ATs:0.7,KQs,KJs:0.7,KTs:0.3,QJs:0.7,QTs:0.3,JTs:0.8,T9s:0.5,98s:0.3,AKo:0.2,AQo:0.7,AJo:0.2,KQo:0.4"
T3SB="QQ+,JJ,TT:0.6,AKs,AQs,AJs:0.7,ATs:0.4,A5s,A4s:0.6,KQs:0.6,KJs:0.5,KTs:0.3,QJs:0.3,AKo,AQo:0.8,AJo:0.2,KQo:0.4"
T3IP="QQ+,JJ:0.7,TT:0.3,AKs,AQs:0.6,AJs:0.4,A5s,A4s:0.6,A3s:0.3,KQs:0.4,KJs:0.4,KTs:0.3,AKo,AQo:0.5,KQo:0.4"
TC="JJ:0.7,TT,99,88:0.8,77:0.6,66:0.3,AQs:0.8,AJs,ATs:0.7,A9s:0.2,KQs,KJs:0.7,KTs:0.4,QJs:0.7,QTs:0.4,JTs:0.7,T9s:0.4,98s:0.2,AQo:0.7,AJo:0.3,KQo:0.4"
PAY9=(30,20,14,10.5,8,6.2,4.8,3.6,2.9)
B9=["UTG","UTG+1","MP","LJ","HJ","CO","BTN","SB","BB"]
def cen(id,nome,n,S,op,ab,tb,hero,vil,oop,ip,pot,sb=.5,ante=1,st=None,pay=None): return dict(id=id,nome=nome,n=n,S=S,op=op,ab=ab,tb=tb,hero=hero,vil=vil,oop=oop,ip=ip,pot=pot,ante=ante,st=st,pay=pay)
# pot = pote no flop (bb); S = stack efetivo no começo da mão; st = todos os stacks (bb) por posição
C3=[
 cen("c1","MTT, chip EV",8,50,"BTN",2.3,10,"SB","BTN",R3SB,CBTN,22),
 cen("c2","MTT, chip EV",8,60,"CO",2.3,10.5,"BB","CO",R3BB,CCO,22.5),
 cen("c3","MTT, chip EV",8,50,"CO",2.3,7,"BTN","CO",CCO,R3IP,16.5),
 cen("c4","MTT, chip EV",8,60,"LJ",2.2,6.8,"CO","LJ",CLJ,R3IP,16.1),
 cen("c5","Cash, chip EV",6,100,"HJ",2.5,8,"BTN","HJ",CCO,R3IP,17.5,ante=0),
 cen("c6","Cash, chip EV",6,100,"CO",2.5,11.5,"SB","CO",R3SB,CCO,24,ante=0),
]
I3=[
 cen("i1","Mesa final, ICM",7,40,"BTN",2.1,8.5,"SB","BTN",T3SB,TC,19,st={"LJ":22,"HJ":18,"CO":31,"BTN":55,"SB":40,"BB":27,"MP":12},pay=PAY9[:7]),
 cen("i2","Mesa final, ICM",6,45,"CO",2.1,6.2,"BTN","CO",TC,T3IP,14.9,st={"LJ":16,"HJ":14,"CO":48,"BTN":45,"SB":24,"BB":33},pay=PAY9[:6]),
 cen("i3","Bolha, ICM (10 jogadores, 9 pagos)",9,40,"HJ",2.1,6,"CO","HJ",TC,T3IP,14.5,st={"UTG":30,"UTG+1":26,"MP":34,"LJ":28,"HJ":40,"CO":44,"BTN":31,"SB":25,"BB":33,"fora":22},pay=PAY9),
 cen("i4","Mesa final, ICM",8,42,"CO",2.1,9,"BB","CO",T3SB,TC,19.5,st={"UTG+1":15,"MP":28,"LJ":19,"HJ":33,"CO":70,"BTN":24,"SB":12,"BB":42},pay=PAY9[:8]),
 cen("i5","Mesa final, ICM (5 jogadores)",5,50,"CO",2.1,6.5,"BTN","CO",TC,R3IP,15.5,st={"HJ":21,"CO":50,"BTN":68,"SB":17,"BB":34},pay=PAY9[:5]),
 cen("i6","Mesa final, ICM (4 jogadores)",4,45,"BTN",2.1,9,"BB","BTN",R3BB,TC,19.5,st={"CO":30,"BTN":45,"SB":20,"BB":56},pay=PAY9[:4]),
]
# blind war e defesa (uma pessoa de cada lado, sem ICM)
SBO="22+,A2s+,K4s+,Q6s+,J7s+,T7s+,96s+,85s+,75s+,64s+,53s+,A7o+,A5o,A4o:0.6,K9o+,Q9o+,J9o+,T9o,98o:0.4"
BBC="TT:0.2,99:0.6,88:0.8,77,66,55,44,33,22,AJs:0.3,ATs:0.6,A9s,A8s,A7s,A6s,A5s:0.6,A4s:0.6,A3s,A2s,KQs:0.5,KJs:0.7,KTs,K9s,K8s,K7s,K6s,K5s,K4s,K3s,K2s,QJs,QTs,Q9s,Q8s,Q7s,Q6s,Q5s,Q4s:0.6,JTs,J9s,J8s,J7s,J6s:0.7,T9s,T8s,T7s,T6s,98s,97s,96s,87s,86s,85s:0.7,76s,75s,74s:0.5,65s,64s,54s,53s,43s,AJo:0.4,ATo:0.7,A9o,A8o,A7o,A6o,A5o,A4o,A3o:0.7,A2o:0.6,KQo:0.6,KJo,KTo,K9o,K8o,K7o:0.7,QJo,QTo,Q9o,Q8o:0.6,JTo,J9o,J8o:0.5,T9o,T8o:0.7,98o,87o:0.7,76o:0.4"
SBC3="JJ:0.4,TT:0.8,99,88,77,66:0.7,55:0.6,44:0.4,AQs:0.7,AJs,ATs,A9s,A8s:0.7,A7s:0.4,A5s:0.6,A4s:0.4,KQs,KJs,KTs,K9s:0.8,QJs,QTs,Q9s:0.7,JTs,J9s:0.8,T9s,T8s:0.6,98s,87s,76s:0.8,65s:0.6,AQo:0.8,AJo:0.9,ATo:0.5,KQo,KJo:0.5,QJo:0.2"
BB3="QQ+,JJ,TT:0.8,99:0.3,AKs,AQs,AJs:0.7,ATs:0.4,A5s:0.5,A4s:0.5,KQs:0.5,KJs:0.3,K7s:0.2,K6s:0.2,Q8s:0.2,J8s:0.2,T7s:0.2,96s:0.2,86s:0.2,75s:0.3,AKo,AQo,AJo:0.5,KQo:0.3,A8o:0.1,K9o:0.1"
BTNO="22+,A2s+,K5s+,Q7s+,J7s+,T7s+,97s+,86s+,76s,75s:0.5,65s,54s,A4o+,A3o:0.5,K9o+,K8o:0.4,Q9o+,J9o+,T9o,98o:0.4"
COO="22+,A2s+,K7s+,Q8s+,J8s+,T8s+,98s,97s:0.6,87s,76s,65s:0.7,A8o+,A5o:0.6,KTo+,QTo+,JTo"
LJO="22:0.5,33:0.6,44:0.8,55+,A3s+,A2s:0.6,K9s+,K8s:0.5,Q9s+,J9s+,T9s,98s:0.7,87s:0.6,ATo+,KJo+,KTo:0.4,QJo:0.6"
DBT="99:0.4,88:0.7,77,66,55,44,33,22,ATs:0.4,A9s:0.7,A8s,A7s,A6s,A3s,A2s,A5s:0.5,A4s:0.5,KJs:0.4,KTs:0.7,K9s:0.8,K8s,K7s,K6s,K5s,K4s,K3s,K2s,QTs:0.8,QJs:0.7,Q9s,Q8s,Q7s,Q6s,Q5s,Q4s:0.6,JTs:0.7,J9s:0.8,J8s,J7s,J6s:0.6,T9s:0.8,T8s,T7s,T6s:0.7,98s,97s,96s,87s:0.8,86s,85s:0.7,76s:0.8,75s,74s:0.4,65s,64s,54s,53s,43s:0.7,AJo:0.3,ATo:0.7,A9o,A8o,A7o,A6o,A5o,A4o,A3o:0.6,KQo:0.4,KJo:0.8,KTo,K9o,K8o:0.6,QJo:0.9,QTo,Q9o,JTo,J9o,J8o:0.3,T9o,T8o:0.4,98o,87o:0.5"
DCO="TT:0.2,99:0.6,88:0.9,77,66,55,44,33,22,AJs:0.3,ATs:0.6,A9s,A8s,A7s,A6s,A3s,A2s,A5s:0.4,A4s:0.4,KQs:0.4,KJs:0.6,KTs:0.9,K9s,K8s,K7s,K6s,K5s,K4s:0.6,QJs:0.8,QTs,Q9s,Q8s,Q7s:0.6,JTs:0.7,J9s,J8s,J7s:0.8,T9s:0.8,T8s,T7s,98s,97s,87s,86s,76s,75s,65s,64s,54s,53s:0.7,AQo:0.3,AJo:0.8,ATo,A9o,A8o:0.8,A5o:0.6,KQo:0.6,KJo,KTo,QJo,QTo:0.9,JTo,T9o:0.7"
BW=cen("bw","Blind war, MTT",8,60,"SB",3,3,"SB","BB",SBO,BBC,7)
BWC=cen("bwc","Blind war, cash",6,100,"SB",3,3,"SB","BB",SBO,BBC,6,ante=0)
BW3=cen("bw3","Blind war, MTT, pote de 3-bet",8,60,"SB",3,9.5,"BB","SB",SBC3,BB3,20)
DF=[cen("d1","Defesa do BB, MTT",8,40,"BTN",2.2,2.2,"BB","BTN",DBT,BTNO,5.9),
    cen("d2","Defesa do BB, MTT",8,60,"CO",2.2,2.2,"BB","CO",DCO,COO,5.9),
    cen("d3","Defesa do BB, MTT",8,50,"LJ",2.2,2.2,"BB","LJ",DCO,LJO,5.9),
    cen("d4","Defesa do BB, cash",6,100,"BTN",2.5,2.5,"BB","BTN",DBT,BTNO,5.5,ante=0)]
# potes simples para as séries do Quiz Drills
BTC="JJ:0.5,TT,99,88,77,66,55,44:0.7,33:0.5,22:0.5,AQs:0.6,AJs,ATs,A9s:0.5,A5s:0.3,KQs,KJs,KTs:0.8,QJs,QTs,JTs,J9s:0.4,T9s,98s,87s:0.8,76s:0.7,65s:0.5,AQo:0.7,AJo:0.6,KQo:0.7"
HJO="22:0.7,33:0.8,44+,A2s+,K8s+,K7s:0.4,Q9s+,J9s+,T9s,T8s:0.6,98s,87s,76s:0.7,65s:0.5,ATo+,A9o:0.4,KTo+,QTo:0.5,QJo,JTo:0.4"
SX=[cen("s1","MTT",8,40,"BTN",2.2,2.2,"BTN","BB",DBT,BTNO,5.9),cen("s2","MTT",8,60,"CO",2.2,2.2,"CO","BB",DCO,COO,5.9),
 cen("s3","MTT",8,50,"LJ",2.2,2.2,"LJ","BB",DCO,LJO,5.9),cen("s4","Cash",6,100,"BTN",2.5,2.5,"BTN","BB",DBT,BTNO,5.5,ante=0),
 cen("s5","Cash",6,100,"CO",2.5,2.5,"CO","BTN",COO,BTC,6.5,ante=0),cen("s6","MTT",8,40,"HJ",2.2,2.2,"HJ","BTN",HJO,BTC,6.9),
 cen("s7","MTT",8,40,"HJ",2.2,2.2,"BTN","HJ",HJO,BTC,6.9)]
# heads-up: o small é o botão e joga em posição depois do flop
HUO="22+,A2s+,K2s+,Q2s+,J3s+,T4s+,95s+,84s+,74s+,63s+,53s+,43s,A2o+,K2o+,Q5o+,J7o+,T7o+,97o+,87o,76o:0.6"
HUD="99:0.3,88:0.6,77,66,55,44,33,22,AJs:0.2,ATs:0.5,A9s:0.7,A8s,A7s,A6s,A5s:0.5,A4s:0.6,A3s,A2s,KQs:0.4,KJs:0.6,KTs:0.8,K9s,K8s,K7s,K6s,K5s,K4s,K3s,K2s,QJs:0.7,QTs:0.8,Q9s,Q8s,Q7s,Q6s,Q5s,Q4s,Q3s:0.7,JTs:0.7,J9s,J8s,J7s,J6s,J5s:0.7,T9s:0.8,T8s,T7s,T6s,98s,97s,96s,95s:0.6,87s,86s,85s,76s,75s,74s:0.7,65s,64s,54s,53s,43s:0.8,AJo:0.3,ATo:0.7,A9o,A8o,A7o,A6o,A5o,A4o,A3o,A2o,KQo:0.4,KJo:0.8,KTo,K9o,K8o,K7o,K6o,K5o:0.7,QJo,QTo,Q9o,Q8o,Q7o:0.6,JTo,J9o,J8o,J7o:0.5,T9o,T8o,98o,97o:0.7,87o,76o:0.7"
HU=[cen("h1","Heads-up, torneio",2,30,"SB",2,2,"SB","BB",HUD,HUO,5),cen("h2","Heads-up, torneio",2,30,"SB",2,2,"BB","SB",HUD,HUO,5),
    cen("h3","Heads-up, cash",2,100,"SB",2.5,2.5,"SB","BB",HUD,HUO,5,ante=0),cen("h4","Heads-up, cash",2,100,"SB",2.5,2.5,"BB","SB",HUD,HUO,5,ante=0)]
# stack curto: quem paga no BB fica sem pares e sem ás forte, que aqui preferem all-in
DST="A2s:0.7,A3s:0.7,A4s:0.5,A6s:0.7,A7s:0.6,KTs:0.6,K9s:0.8,K8s,K7s,K6s,K5s,K4s,K3s,K2s,QJs:0.6,QTs:0.8,Q9s,Q8s,Q7s,Q6s,Q5s,Q4s:0.6,JTs:0.7,J9s:0.8,J8s,J7s,J6s:0.7,T9s:0.8,T8s,T7s,T6s:0.7,98s,97s,96s,87s,86s,76s,75s,65s,64s,54s,53s,KJo:0.6,KTo:0.8,K9o,K8o,K7o:0.7,QJo:0.8,QTo,Q9o,Q8o:0.6,JTo,J9o,J8o:0.6,T9o,T8o:0.7,98o,87o:0.7,A5o:0.5,A4o:0.5,A3o:0.6,A2o:0.6"
CUR=[cen("k1","Stack curto, MTT",8,20,"BTN",2,2,"BTN","BB",DST,BTNO,5.5),cen("k2","Stack curto, MTT",8,20,"BTN",2,2,"BB","BTN",DST,BTNO,5.5),
     cen("k3","Spin & Go",3,20,"BTN",2,2,"BTN","BB",DST,BTNO,4.5,ante=0),cen("k4","Spin & Go",3,20,"BTN",2,2,"BB","BTN",DST,BTNO,4.5,ante=0)]
