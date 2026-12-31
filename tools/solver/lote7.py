import roda; from roda import *
from cen import *
roda.G="/home/claude/solver/t2/release/examples/gen"
B=dict(fo="|3x",fi="33%,75%|3x",to="75%|3x",ti="75%|3x",ro="75%|a",ri="75%|a",td="",cap=2500000000)
F=[f for s in range(2) for f in flops(6006+s,16)]
for i in range(20): resolve(HU[i%4],F[i],500,f"hu_{HU[i%4]['id']}_{i:02d}",i+7000,sizes=B,iters=110,target=.009)
