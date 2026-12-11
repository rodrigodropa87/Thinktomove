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


# ---------------------------------------------------------------------------
# Avaliador rápido de 7 cartas (cartas como inteiros 0..51: rank*4+naipe).
# Usado por gen2.py para as mãos de flop, turn e river (conta exata) e para
# o Monte Carlo pré-flop. Mantém a API antiga (eq, combos, expand) intacta.
# ---------------------------------------------------------------------------
RI = {r: i for i, r in enumerate(R)}
_STR = [((0b11111 << (8 - i)), 12 - i) for i in range(9)] + [(0b1000000001111, 3)]


def ci(s):
    """'As' -> int"""
    return RI[s[0]] * 4 + S.index(s[1])


def straight_hi(mask):
    for m, h in _STR:
        if mask & m == m:
            return h
    return -1


def ev7(cards):
    """Força da mão (5 a 7 cartas). Maior é melhor; categoria = valor >> 20."""
    cnt = [0] * 13; sc = [0, 0, 0, 0]; sm = [0, 0, 0, 0]
    for c in cards:
        r = c >> 2; s = c & 3
        cnt[r] += 1; sc[s] += 1; sm[s] |= 1 << r
    for s in range(4):
        if sc[s] >= 5:
            m = sm[s]; h = straight_hi(m)
            if h >= 0:
                return (8 << 20) | h
            rs = [r for r in range(12, -1, -1) if m >> r & 1][:5]
            return (5 << 20) | (rs[0] << 16) | (rs[1] << 12) | (rs[2] << 8) | (rs[3] << 4) | rs[4]
    mask = 0; quads = -1; trips = []; pairs = []; singles = []
    for r in range(12, -1, -1):
        n = cnt[r]
        if n:
            mask |= 1 << r
        if n == 4: quads = r
        elif n == 3: trips.append(r)
        elif n == 2: pairs.append(r)
        elif n == 1: singles.append(r)
    if quads >= 0:
        k = max([r for r in range(13) if cnt[r] and r != quads] or [0])
        return (7 << 20) | (quads << 4) | k
    if trips and (len(trips) > 1 or pairs):
        t = trips[0]; p = max(trips[1] if len(trips) > 1 else -1, pairs[0] if pairs else -1)
        return (6 << 20) | (t << 4) | p
    h = straight_hi(mask)
    if h >= 0:
        return (4 << 20) | h
    k = singles + [0, 0, 0, 0, 0]
    if trips:
        return (3 << 20) | (trips[0] << 8) | (k[0] << 4) | k[1]
    if len(pairs) >= 2:
        rest = [r for r in range(12, -1, -1) if cnt[r] and r not in pairs[:2]] + [0]
        return (2 << 20) | (pairs[0] << 8) | (pairs[1] << 4) | rest[0]
    if pairs:
        return (1 << 20) | (pairs[0] << 12) | (k[0] << 8) | (k[1] << 4) | k[2]
    return (k[0] << 16) | (k[1] << 12) | (k[2] << 8) | (k[3] << 4) | k[4]


def classe_combos(h):
    """'AKs' / 'T9o' / 'QQ' -> lista de pares de inteiros"""
    a, b = RI[h[0]], RI[h[1]]
    if len(h) == 2:
        return [(a * 4 + s, a * 4 + t) for s, t in itertools.combinations(range(4), 2)]
    if h[2] == "s":
        return [(a * 4 + s, b * 4 + s) for s in range(4)]
    return [(a * 4 + s, b * 4 + t) for s in range(4) for t in range(4) if s != t]


def rcombos(classes, dead=()):
    d = set(dead)
    return [c for cl in classes for c in classe_combos(cl) if c[0] not in d and c[1] not in d]


def eq_pre(hero, vcombos, n=30000, rnd=random):
    """Equidade pré-flop (Monte Carlo) do hero contra uma lista de combos."""
    w = 0.0
    for _ in range(n):
        v = rnd.choice(vcombos); used = {hero[0], hero[1], v[0], v[1]}
        b = []
        while len(b) < 5:
            c = rnd.randrange(52)
            if c not in used:
                used.add(c); b.append(c)
        a, z = ev7([hero[0], hero[1]] + b), ev7([v[0], v[1]] + b)
        w += 1 if a > z else .5 if a == z else 0
    return w / n


def eq_board(hero, vcombos, board):
    """Equidade EXATA no flop, turn ou river contra uma lista de combos."""
    dead = set(hero) | set(board)
    falta = 5 - len(board)
    deck = [c for c in range(52) if c not in dead]
    runs = list(itertools.combinations(deck, falta))
    hs = {r: ev7(list(hero) + board + list(r)) for r in runs}
    w = tot = 0.0
    for v in vcombos:
        for r in runs:
            if v[0] in r or v[1] in r:
                continue
            a = hs[r]; z = ev7(list(v) + board + list(r))
            w += 1 if a > z else .5 if a == z else 0
            tot += 1
    return w / tot if tot else 0.0
