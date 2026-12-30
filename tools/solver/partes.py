from roda import *
# quanto do pote cada mão de 3-bet recupera em média, em 24 flops por cenário
Z=dict(fo="33%,75%|a",fi="33%,75%|a",to="66%|a",ti="66%|a",ro="66%|a",ri="66%|a")
F=flops(31,24)
for c in (C3[0],C3[2]):
    for k,f in enumerate(F): resolve(c,f,0,f"sh_{c['id']}_{k:02d}",1,sizes=Z,iters=120,target=.008)
