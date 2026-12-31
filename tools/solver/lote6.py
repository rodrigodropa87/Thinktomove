import re
src=open("lotebw.py").read().split("def bw(i)")[0].replace("import time,subprocess\n",""); exec(src)
F2=[f for s in range(3) for f in flops(5150+s,24)]
B2=dict(B,to="75%|3x",ti="75%|3x")
for i in range(9):
    c=DF[i%4]; resolve(c,F2[i],600,f"df_{20+i}",i+900,sizes=D if c["id"]=="d4" else B,iters=120,target=.008)
for i,j in enumerate([0,1,2,3,4,8,9,10,11,14,15,17]):
    e,c,h,l=P[j]; resolve(c,F2[12+i],400,f"bw{e}_{30+i}",i+950,sizes=T if c is BW3 else A,heroP=h,leak=l,iters=130,target=.008)
