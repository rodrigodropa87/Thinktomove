import roda; from roda import *
from cen import *
roda.G="/home/claude/solver/t2/release/examples/gen"
B=dict(fo="|3x,a",fi="33%,75%|2.5x,a",to="50%,100%|a",ti="50%,100%|a",ro="50%,100%|a",ri="50%,100%|a",td="",cap=2500000000)
F=[f for s in range(2) for f in flops(8118+s,18)]
for i in range(24): resolve(CUR[i%4],F[i],450,f"k_{CUR[i%4]['id']}_{i:02d}",i+8000,sizes=B,iters=120,target=.008)
