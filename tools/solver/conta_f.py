RK="23456789TJQKA"
def faixa(s):
    d={}
    for t in s.split(","):
        a,_,w=t.partition(":"); w=float(w or 1)
        if a.endswith("+"):
            a=a[:-1]
            if a[0]==a[1]:
                for r in RK[RK.index(a[0]):]: d[r+r]=w
            else:
                for r in RK[RK.index(a[1]):RK.index(a[0])]: d[a[0]+r+a[2:]]=w
        else: d[a]=w
    return d
