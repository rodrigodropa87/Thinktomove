import numpy as np,json,re,sys
R='23456789TJQKA';NM=[]
for a in range(12,-1,-1):
    for b in range(a,-1,-1):
        for s in ([0] if a==b else [1,0]): NM.append(R[a]+R[b]+('' if a==b else 's' if s else 'o'))
IX={n:i for i,n in enumerate(NM)};E=np.zeros((169,169));W=np.zeros((169,169))
for l in open('eq.txt'):
    i,j,e,w=l.split();i,j=int(i),int(j);E[i,j]=float(e);E[j,i]=1-float(e);W[i,j]=W[j,i]=int(w)
for i in range(169):E[i,i]=.5
C=np.array([6 if len(n)==2 else 4 if n[2]=='s' else 12 for n in NM])
W=W/C[:,None] # combos de j que restam dado i
TOT=1225
print('confere AA x KK',E[IX['AA'],IX['KK']],'AKs x QQ',E[IX['AKs'],IX['QQ']],'72o x AA',E[IX['72o'],IX['AA']])
POS={2:['SB','BB'],3:['BTN','SB','BB']};
for n in range(4,10):POS[n]=['UTG','UTG+1','MP','LJ','HJ','CO','BTN','SB','BB'][9-n:]
def solve(n,S,ante,hero,it=1500):
    """abre all-in de hero, todos antes largaram; os de tras pagam ou largam (1o que paga fecha)"""
    P=POS[n];i=P.index(hero);dep=P[i+1:];post=lambda p:.5 if p=='SB' else 1 if p=='BB' else 0
    St=S-ante;pot0=1.5+n*ante;h=np.ones(169);cs=[np.ones(169)*.3 for _ in dep]
    hm=np.zeros(169)
    for t in range(1,it):
        # valor do all-in
        res=np.ones(169);ev=np.zeros(169)
        for p,c in zip(dep,cs):
            wt=W*c[None,:];f=wt.sum(1)/TOT;e=(wt*E).sum(1)/np.maximum(wt.sum(1),1e-9);pt=2*St+pot0-post(hero)-post(p);ev+=res*f*(e*pt-(St-post(hero)));res=res*(1-f)
        ev+=res*pot0;h+=((ev>0)-h)*2/(t+2)
        for k,p in enumerate(dep):
            wt=W*h[None,:];e=(wt*E).sum(1)/np.maximum(wt.sum(1),1e-9);pt=2*St+pot0-post(hero)-post(p);cs[k]+=(((e*pt-(St-post(p)))>0)-cs[k])*2/(t+2)
    return h,cs,ev,dep
if __name__=='__main__':
    for n,S,ho in((2,10,'SB'),(2,15,'SB'),(9,10,'UTG'),(9,10,'BTN'),(9,10,'SB'),(9,10,'CO')):
        h,cs,ev,d=solve(n,S,.1 if n>2 else 0,ho);print(n,S,ho,'empurra %.1f%%'%(100*(h*C).sum()/1326),'pagam',['%s %.1f'%(p,100*(c*C).sum()/1326) for p,c in zip(d,cs)])
