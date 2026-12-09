import random,itertools,sys
R="23456789TJQKA";S="shdc"
def rank5(c):
    rs=sorted([x[0] for x in c],reverse=True);fl=len({x[1] for x in c})==1
    cnt={};[cnt.__setitem__(r,cnt.get(r,0)+1) for r in rs]
    g=sorted(cnt.items(),key=lambda x:(x[1],x[0]),reverse=True);u=sorted(set(rs),reverse=True)
    st=None
    if len(u)==5:
        if u[0]-u[4]==4:st=u[0]
        elif u==[12,3,2,1,0]:st=3
    if st is not None and fl:return(8,st)
    if g[0][1]==4:return(7,g[0][0],g[1][0])
    if g[0][1]==3 and g[1][1]==2:return(6,g[0][0],g[1][0])
    if fl:return(5,*rs)
    if st is not None:return(4,st)
    if g[0][1]==3:return(3,g[0][0],*[x[0] for x in g[1:]])
    if g[0][1]==2 and g[1][1]==2:return(2,g[0][0],g[1][0],g[2][0])
    if g[0][1]==2:return(1,g[0][0],*[x[0] for x in g[1:]])
    return(0,*rs)
def best(c):return max(rank5(x) for x in itertools.combinations(c,5))
def card(s):return(R.index(s[0]),s[1])
DECK=[(r,s) for r in range(13) for s in S]
def combos(rng):
    out=[]
    for h in rng.split(","):
        h=h.strip()
        if len(h)==2 and h[0]==h[1]:
            r=R.index(h[0]);out+=[((r,a),(r,b)) for a,b in itertools.combinations(S,2)]
        elif len(h)==4: out.append((card(h[:2]),card(h[2:])))
        else:
            a,b=R.index(h[0]),R.index(h[1])
            if h[2]=="s":out+=[((a,s),(b,s)) for s in S]
            else:out+=[((a,s),(b,t)) for s in S for t in S if s!=t]
    return out
def expand(spec):
    # spec like "99+,AJs+,KQo" simple + notation
    res=[]
    for t in spec.split(","):
        t=t.strip()
        if t.endswith("+"):
            t=t[:-1]
            if len(t)==2 and t[0]==t[1]:
                for r in R[R.index(t[0]):]:res.append(r+r)
            else:
                hi,lo,k=t[0],t[1],t[2]
                for r in R[R.index(lo):R.index(hi)]:res.append(hi+r+k)
        elif "-" in t:
            a,b=t.split("-")
            if a[0]==a[1]:
                for r in R[R.index(b[0]):R.index(a[0])+1]:res.append(r+r)
            else:
                for r in R[R.index(b[1]):R.index(a[1])+1]:res.append(a[0]+r+a[2])
        else:res.append(t)
    return ",".join(res)
def eq(hero,rng,board="",n=6000):
    h=[card(hero[:2]),card(hero[2:])];bd=[card(board[i:i+2]) for i in range(0,len(board),2)]
    cs=[c for c in combos(expand(rng)) if not set(c)&set(h+bd)]
    w=0.0
    for _ in range(n):
        v=random.choice(cs);dead=set(h)|set(v)|set(bd)
        rest=random.sample([c for c in DECK if c not in dead],5-len(bd));b=bd+rest
        a,c=best(h+b),best(list(v)+b)
        w+=1 if a>c else .5 if a==c else 0
    return w/n,len(cs)
if __name__=="__main__":
    print(eq(sys.argv[1],sys.argv[2],sys.argv[3] if len(sys.argv)>3 else ""))
