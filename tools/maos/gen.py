import eq, json, random, sys, os
random.seed(int(sys.argv[2]) if len(sys.argv) > 2 else 7)
ORDER = json.load(open("" + __import__("os").path.join(__import__("os").path.dirname(__file__), "order.json") + ""))
W = {h: (6 if len(h) == 2 else 4 if h[2] == "s" else 12) for h in ORDER}
TOT = sum(W.values())
POS = {9: ["UTG", "UTG+1", "MP", "LJ", "HJ", "CO", "BTN", "SB", "BB"], 6: ["LJ", "HJ", "CO", "BTN", "SB", "BB"]}
# % aproximado de all-in (ChipEV, com ante) por stack
PUSH = {"UTG": 11, "UTG+1": 12, "MP": 14, "LJ": 16, "HJ": 19, "CO": 24, "BTN": 33, "SB": 48}
NOME = {"UTG": "UTG", "UTG+1": "UTG+1", "MP": "MP", "LJ": "LJ", "HJ": "HJ", "CO": "cutoff", "BTN": "botão", "SB": "small blind"}
RN = "AKQJT98765432"
NAIPE = {"s": "♠", "h": "♥", "d": "♦", "c": "♣"}


def top(pct):
    out, acc = [], 0
    for h in ORDER:
        if acc / TOT * 100 >= pct: break
        out.append(h); acc += W[h]
    return out


def resumo(rng):
    s = set(rng); partes = []
    pares = [r for r in RN if r + r in s]
    if pares: partes.append(f"pares {pares[-1]*2}+" if all(r + r in s for r in RN[:RN.index(pares[-1]) + 1]) else "pares " + ", ".join(p * 2 for p in pares))
    for hi in "AKQJT9":
        for k, nm in (("s", "suited"), ("o", "offsuit")):
            lows = [lo for lo in RN[RN.index(hi) + 1:] if hi + lo + k in s]
            if not lows: continue
            cont = all(hi + lo + k in s for lo in RN[RN.index(hi) + 1:RN.index(lows[-1]) + 1])
            partes.append(f"{hi}{lows[-1]}{nm[0]}+" if cont else ", ".join(hi + lo + k for lo in lows))
    return ", ".join(partes)


def carta(h):
    a, b = h[0], h[1]
    if len(h) == 2: s1, s2 = random.sample("shdc", 2)
    elif h[2] == "s": s1 = s2 = random.choice("shdc")
    else: s1, s2 = random.sample("shdc", 2)
    return a + s1 + b + s2


def legivel(c):
    f = lambda r: "10" if r == "T" else r
    return [f(c[0]) + NAIPE[c[1]], f(c[2]) + NAIPE[c[3]]]


def spot():
    n = random.choice([9, 9, 6])
    L = POS[n]; vil = random.choice(L[:-1]); st = random.choice([7, 8, 9, 10, 11, 12, 13, 14, 15])
    pct = PUSH[vil] * (1.25 if n == 6 and vil not in ("SB",) else 1) * (12 / st) ** 0.45
    pct = max(6, min(70, round(pct)))
    rng = top(pct)
    hand = random.choice(ORDER[:110])
    hs = carta(hand)
    ante = 0.1
    e, _ = eq.eq(hs, ",".join(rng), n=9000)
    need0 = ((st - 0.1) - 1) / (2 * (st - 0.1) + 0.1 * n + (0.5 if vil != "SB" else 0))
    if abs(e - need0) < 0.03: e, _ = eq.eq(hs, ",".join(rng), n=30000)
    shove = st - ante
    hero_st = st + random.choice([0, 2, 5, 9, 15])
    call = shove - 1
    pot = 2 * shove + ante * n + (0.5 if vil != "SB" else 0)
    need = call / pot
    return dict(n=n, vil=vil, st=st, pct=pct, rng=rng, hand=hand, hs=hs, e=e, need=need, pot=pot, call=call, hero_st=hero_st)


def nivel(m):
    if m >= 0.08: return "Fácil"
    if 0.03 <= m < 0.07: return "Médio"
    if 0.01 <= m < 0.025: return "Difícil"
    return None


def faz(s, idx):
    m = abs(s["e"] - s["need"]); nv = nivel(m)
    if not nv: return None
    E, N = round(s["e"] * 100), round(s["need"] * 100)
    if E == N: return None
    pagar = s["e"] > s["need"]
    vil = s["vil"]; n = s["n"]; L = POS[n]
    cards = legivel(s["hs"])
    acoes = []
    for p in L[:L.index(vil)]: acoes.append({"p": p, "a": "fold"})
    acoes.append({"p": vil, "a": "allin"})
    for p in L[L.index(vil) + 1:-1]: acoes.append({"p": p, "a": "fold"})
    acoes.append({"p": "BB", "a": "pensa"})
    nums = f"Você tem cerca de {E}% de equidade contra esse range e precisa de {N}% (paga {str(round(s['call'],1)).replace('.',',')} bb para um pote final de {str(round(s['pot'],1)).replace('.',',')} bb)."
    nums = nums.replace(".", ",").replace(",)", ".)").replace("bb,", "bb.") if False else nums
    dif = nv == "Difícil"
    certo_call = ("Pagar: contra esse range, a sua equidade passa do que o pote exige", 10 if pagar else 0,
                  (("Certo. " if pagar else "Não desta vez. ") + nums))
    certo_fold = ("Foldar: contra esse range, a sua equidade não chega ao que o pote exige", 10 if not pagar else 0,
                  (("Certo. " if not pagar else "Não desta vez. ") + nums))
    if pagar:
        extras = [("Pagar, porque já tem 1 bb seu no pote", 4, "A decisão está certa, mas o motivo não. O blind que você já pôs ajuda nas odds, só que o que decide é a equidade contra o range."),
                  ("Foldar: é melhor esperar um spot melhor", 5 if dif else 2, "Esperar custa caro: quando a conta dá call, foldar joga fichas fora no longo prazo."),
                  ("Foldar: contra all-in, só se paga com par alto ou AK", 0, "Isso é apertado demais. Contra quem vai all-in com muitas mãos, o call fica bem mais largo.")]
    else:
        extras = [("Foldar só porque nunca vale arriscar o torneio", 4, "A decisão está certa, mas o motivo não. Às vezes arriscar é o certo; aqui a conta é que não fecha."),
                  ("Pagar: a mão é boa demais para foldar com esse stack", 5 if dif else 2, "A mão parece boa, mas contra esse range ela não tem equidade suficiente."),
                  ("Pagar: o big blind precisa defender sempre", 0, "Não existe defender sempre. Contra um all-in, o que decide é a equidade contra o range e as odds do pote.")]
    ops = [certo_call, certo_fold] + extras
    ops = [list(o) for o in ops]
    nome = NOME[vil]
    tit = f"{s['hand']} no BB contra o all-in do {nome} ({s['st']} bb)"
    rtxt = resumo(s["rng"])
    perg = f"O {nome} vai all-in com cerca de {s['pct']}% das mãos ({rtxt}). Em ChipEV, você paga ou folda?"
    com = f"Acertar este tipo de spot é fazer a conta: equidade contra o range ({E}%) contra o preço do pote ({N}%)."
    if pagar and nv == "Difícil":
        com += " Atenção: perto da premiação (ICM), você precisaria de bem mais equidade, e este call viraria fold."
    if not pagar and nv == "Difícil":
        com += " É bem no limite: se o vilão for mais solto do que isso, o call passa a ser bom."
    if s["st"] <= 10:
        com += " Com stacks curtos, o preço do pote é bom, então dá para pagar mais largo do que parece."
    hid = f"g{idx:03d}-{s['hand'].lower()}-{vil.lower().replace('+','1')}-{s['st']}"
    return dict(id=hid, titulo=tit, nivel=nv, data=DATA,
                mesa=f"Mesa de {n} · {s['st']} bb efetivos · ante 0,1 · ChipEV · Nível {nv.lower()}",
                jogadores=n, stacks={"*": s["hero_st"], vil: s["st"]}, blinds=[0.5, 1], ante=0.1, hero="BB", cartas=cards,
                acoes=acoes, board=[], pergunta=perg, opcoes=ops, comentario=com,
                fim=None, _m=m)


DATA = sys.argv[3] if len(sys.argv) > 3 else "2026-12-09"
alvo = {"Fácil": int(sys.argv[1]) // 3, "Médio": int(sys.argv[1]) // 3, "Difícil": int(sys.argv[1]) - 2 * (int(sys.argv[1]) // 3)}
_LP = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "maos", "lista.json")
_LISTA = json.load(open(_LP)) if os.path.exists(_LP) else []
TIT_EXIST = {x["titulo"] for x in _LISTA}
BASE = max([int(x["id"][1:4]) for x in _LISTA if x["id"][:1] == "g" and x["id"][1:4].isdigit()] or [0])
feitas, vistos, i = [], set(), 0
while any(alvo.values()) and i < 2000:
    i += 1
    s = spot(); key = (s["hand"], s["vil"], s["st"], s["n"])
    if key in vistos or sum(1 for h in feitas if h["titulo"].startswith(s["hand"]+" ")) >= 2 or sum(1 for h in feitas if h["titulo"].startswith(s["hand"]+" ") and NOME[s["vil"]] in h["titulo"]): continue
    vistos.add(key)
    h = faz(s, BASE + len(feitas) + 1)
    if h and h["titulo"] in TIT_EXIST: continue
    if h and alvo[h["nivel"]] > 0:
        alvo[h["nivel"]] -= 1; feitas.append(h)
random.shuffle(feitas)
json.dump(feitas, open(__import__("os").path.join(__import__("os").path.dirname(__file__), "out.json"), "w"), ensure_ascii=False)
print(len(feitas), i, {k: sum(1 for h in feitas if h["nivel"] == k) for k in ("Fácil", "Médio", "Difícil")})
