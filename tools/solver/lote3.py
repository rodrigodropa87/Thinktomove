from roda import *
L=dict(fo="33%,75%|3x",fi="33%,75%|3x",to="50%,110%|3x",ti="50%,110%|3x",ro="33%,75%,130%|a",ri="33%,75%,130%|a")
F=flops(2026,60); k=0
for v in range(4):
    for c in C3+I3:
        resolve(c,F[k],160,f"b3_{c['id']}_{v}",k+11,sizes=L if c["id"] in("c4","c5","c6","i3") else None,iters=160,target=.006); k+=1
