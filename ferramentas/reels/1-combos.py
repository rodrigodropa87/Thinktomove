import itertools,json,sys
R='23456789TJQKA'
def score(cs):
    best=None
    for h in itertools.combinations(cs,5):
        r=sorted((R.index(c[0]) for c in h),reverse=True)
        g=sorted(((r.count(x),x) for x in set(r)),reverse=True)
        fl=len({c[1] for c in h})==1
        u=sorted(set(r)); st=u[-1] if len(u)==5 and (u[4]-u[0]==4) else (3 if u==[0,1,2,3,12] else None)
        p=[a for a,_ in g]
        k=8 if fl and st is not None else 7 if p[0]==4 else 6 if p[:2]==[3,2] else 5 if fl else 4 if st is not None else 3 if p[0]==3 else 2 if p[:2]==[2,2] else 1 if p[0]==2 else 0
        v=(k,[st] if k in(4,8) else [x for _,x in g])
        if best is None or v>best: best=v
    return best
B=['As','9d','4c','8h','2s']
def run(H,rng):
    dead=set(B+H); hs=score(H+B); out={}
    for n in rng:
        a,b=n[0],n[1]
        for s in 'shdc':
            for t in 'shdc':
                if a==b and s>=t: continue
                su=s==t
                if len(n)==3 and n[2]=='s' and not su: continue
                c=[a+s,b+t]
                if dead&set(c): continue
                key=n[:2] if a==b else n[:2]+('s' if su else 'o')
                v=score(c+B); w='W' if hs>v else 'L' if hs<v else 'T'
                out.setdefault(key,[0,w]); out[key][0]+=1; assert out[key][1]==w
    W=sum(c for c,w in out.values() if w=='W'); L=sum(c for c,w in out.values() if w=='L')
    return W,L,out
rng=['AK','AQ','AJ','A9','98','99','88','44','JT','T7s','76s','65s']
for H in (['Ah','Tc'],['Ah','3c']):
    W,L,o=run(H,rng); print(H,W,L,W/(W+L),'EV',(W*45-L*22.5)/(W+L),o)
json.dump(run(['Ah','Tc'],rng)[2],open(sys.argv[1],'w'))
