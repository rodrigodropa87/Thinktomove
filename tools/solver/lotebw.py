import time,subprocess
import roda; from roda import *
roda.G="/home/claude/solver/t2/release/examples/gen"
A=dict(fo="33%,75%|3x",fi="33%,75%|3x",to="75%|a",ti="75%|a",ro="75%|a",ri="75%|a",td="",cap=3000000000)
B=dict(A,fo="|3x"); D=dict(fo="|3x",fi="33%,75%|3x",to="75%|3x",ti="75%|3x",ro="40%,100%|a",ri="40%,100%|a",td="",cap=3000000000)
T=dict(fo="33%,75%|2.7x,a",fi="33%,75%|2.7x,a",to="33%,66%,110%|a",ti="33%,66%,110%|a",ro="33%,75%,130%|a",ri="33%,75%,130%|a",td="",cap=3000000000)
F=flops(777,40)
# episódio, cenário, herói, vazamento do vilão
P=[(1,BW,"SB",None),(3,BW,"SB","overfold:0.45"),(4,BW,"BB","overbet:0.7"),(2,BW,"BB",None),(5,BW3,"BB","station:0.7"),(2,BW3,"BB",None),
   (1,BW,"SB",None),(3,BW,"SB","station:0.7"),(4,BW,"BB","passive:0.75"),(5,BW3,"BB","overfold:0.5"),(2,BW3,"BB",None),(5,BW3,"SB","overbet:0.8"),
   (1,BW,"SB",None),(3,BW,"SB","overfold:0.45"),(4,BW,"BB","overbet:0.7"),(2,BW,"BB",None),(5,BW3,"BB","passive:0.75"),(1,BW3,"SB",None),(5,BW3,"SB",None)]
G=flops(4242,14); N=0
def bw(i):
    e,c,h,l=P[i]; resolve(c,F[i],120,f"bw{e}_{i:02d}",i+300,sizes=T if c is BW3 else A,heroP=h,leak=l,iters=130,target=.008)
def df(i):
    c=DF[i%4]; resolve(c,G[i],120,f"df_{i:02d}",i+500,sizes=D if c["id"]=="d4" else B,iters=140,target=.008)
for i in range(19): bw(i)
for i in range(11): df(i)
