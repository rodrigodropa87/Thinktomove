import sys,os,json,random,subprocess,time
from cen import *
G="/home/claude/solver/ps/target/release/examples/gen"
RK="23456789TJQKA";SU="cdhs"
def flops(seed,n,altos=True):
    """flops variados: um de cada textura, sem repetir as mesmas cartas"""
    r=random.Random(seed); tex=["A_seco","K_med","Q_conect","J_conect","T_baixo","baixo","par","mono","AK","duas_naipe","seco2","meio"]; r.shuffle(tex); out=[];vis=set()
    def ok(c,t):
        R=sorted([x//4 for x in c],reverse=True); s=len({x%4 for x in c}); u=len(set(R))
        return {"A_seco":R[0]==12 and R[1]<=8 and u==3 and s>=2,"K_med":R[0]==11 and 5<=R[1]<=9 and u==3,"Q_conect":R[0]==10 and R[0]-R[2]<=4 and u==3 and s>=2,"J_conect":R[0]==9 and R[0]-R[2]<=4 and u==3 and s>=2,"T_baixo":R[0]==8 and R[1]<=5 and u==3,"baixo":R[0]<=6 and u==3 and s>=2,"par":u==2,"mono":s==1 and u==3,"AK":R[0]>=11 and R[1]>=9 and u==3 and s>=2,"duas_naipe":s==2 and u==3 and R[0]>=9,"seco2":s==3 and u==3 and R[0]-R[1]>=3 and R[1]-R[2]>=3,"meio":7<=R[0]<=9 and u==3 and s>=2}[t]
    i=0
    while len(out)<n:
        t=tex[i%len(tex)]; c=r.sample(range(52),3); k=tuple(sorted(x//4 for x in c))
        if ok(c,t) and k not in vis: vis.add(k); out.append(sorted(c,reverse=True)); i+=1
    return out
def nm(c): return RK[c//4]+SU[c%4]
def resolve(c,flop,n,tag,seed,only=None,leak=None,sizes=None,iters=260,target=.005,heroP=None):
    out=f"out/{tag}.jsonl"
    if os.path.exists(out) and os.path.getsize(out)>500: return
    os.makedirs("out",exist_ok=True); hero=heroP or c["hero"]; vil=c["vil"] if hero==c["hero"] else c["hero"]
    ordem=["SB","BB","UTG","UTG+1","MP","LJ","HJ","CO","BTN"]; oopP,ipP=sorted((hero,vil),key=ordem.index)
    if c["n"]==2: oopP,ipP="BB","SB"
    d=lambda p:1 if p=="BB" and c["ante"] else 0
    st=c["st"] or {hero:c["S"],vil:c["S"]}; rest={p:round(10*(st[p]-c["tb"]-d(p))) for p in (oopP,ipP)}; eff=min(rest.values()); sp=round(c["pot"]*10)
    S=dict(oop=c["oop"],ip=c["ip"],flop="".join(nm(x) for x in flop),pot=sp,stack=eff,iters=iters,target=target,hero=0 if hero==oopP else 1,seed=seed,n=n)
    z=sizes or dict(fo="25%,50%,80%|2.7x,a",fi="25%,50%,80%|2.7x,a",to="33%,66%,110%|2.7x,a",ti="33%,66%,110%|2.7x,a",ro="33%,75%,130%|2.7x,a",ri="33%,75%,130%|2.7x,a"); S.update(z)
    if only: S["only"]=only
    if leak: S["leak"]=leak
    if c["pay"]:
        fn=f"icm_{c['id']}.txt"
        if not os.path.exists(fn):
            ps=list(st); v=[]
            for p in ps:
                x=st[p]*10
                if p in rest: x=rest[p]
                elif p=="SB": x-=5
                elif p=="BB": x-=20
                v.append(x)
            tabela(v,c["pay"],ps.index(oopP),ps.index(ipP),sp,eff,fn)
        S["icm"]=fn
    sf=f"out/{tag}.spec"; open(sf,"w").write("\n".join(f"{k}={v}" for k,v in S.items()))
    t=time.time(); p=subprocess.run([G,sf],capture_output=True,text=True)
    if p.returncode: print("ERRO",tag,p.stderr[-300:],flush=True); return
    meta=dict(meta=1,cen=c["id"],hero=hero,vil=vil,oop=oopP,flop=flop,sp=sp,eff=eff,leak=leak,log=p.stderr.strip())
    open(out,"w").write(json.dumps(meta)+"\n"+p.stdout); print(tag,p.stderr.strip(),"%.0fs"%(time.time()-t),p.stdout.count("\n"),flush=True)
