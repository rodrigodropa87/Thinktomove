import roda; from roda import *
from cen import *
roda.G="/home/claude/solver/t2/release/examples/gen"
L=dict(fo="33%,75%|3x",fi="33%,75%|3x",to="50%,110%|3x",ti="50%,110%|3x",ro="33%,75%,130%|a",ri="33%,75%,130%|a")
T=dict(fo="33%,75%|2.7x,a",fi="33%,75%|2.7x,a",to="33%,66%,110%|a",ti="33%,66%,110%|a",ro="33%,75%,130%|a",ri="33%,75%,130%|a",cap=3000000000)
B=dict(fo="|3x",fi="33%,75%|3x",to="75%|3x",ti="75%|3x",ro="40%,100%|a",ri="40%,100%|a",td="",cap=3000000000)
O=dict(B,fo="33%,75%|3x")
F=[f for s in range(6) for f in flops(90210+s,30)]; X={c["id"]:c for c in C3+I3}; k=0
def r3(ids,v):
    global k
    for i in ids: resolve(X[i],F[k],500,f"b3_{i}_{v}",k+4000,sizes=L if i in("c4","c5","c6","i3") else T,iters=140,target=.007); k+=1
def sr(cs,v):
    global k
    for c in cs: resolve(c,F[k],260,f"s_{c['id']}_{v:02d}",k+4000,sizes=O if c["id"] in("s5","s6","s7") else B,iters=130,target=.008); k+=1
W=BW
for v in range(4,7): r3(["i2","i5","i3","c3","c4","c5"],v); r3(["i1","i4","i6","c1","c2","c6"],v); sr(SX,v)
for v in range(7,12): sr(SX,v); r3(["i2","i5","c3","i1","c1"],v)
