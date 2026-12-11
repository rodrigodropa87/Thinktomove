#!/usr/bin/env python3
"""Gerador de mãos variadas com quiz: pré-flop, flop, turn e river.

Toda resposta sai de conta, nunca de palpite:
  * pagar/foldar: equidade EXATA do hero contra o range escrito na pergunta
    (flop, turn e river) ou Monte Carlo (pré-flop), comparada com as pot odds;
  * open-shove e reshove: EV do all-in contra 0 (fold), com as faixas de call
    de quem está atrás escritas na pergunta (consideramos só o primeiro call).
A margem (em pontos percentuais de equidade) define o nível:
  fácil >= 8, médio 3 a 7, difícil 1 a 2,5. Fora disso, o spot é descartado.

Uso: python3 gen2.py DATA [semente] [--write]
  Sem --write, só imprime o resumo. Com --write, grava maos/<id>.json e
  acrescenta as entradas no fim de maos/lista.json (mantendo a ordem antiga).
"""
import itertools
import json
import os
import random
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import eq  # noqa: E402
from eq import ev7, rcombos, classe_combos, eq_pre, eq_board, straight_hi  # noqa: E402

RAIZ = os.path.normpath(os.path.join(AQUI, "..", ".."))
DATA = sys.argv[1] if len(sys.argv) > 1 else "2026-12-11"
SEED = int(sys.argv[2]) if len(sys.argv) > 2 and sys.argv[2].isdigit() else 11
WRITE = "--write" in sys.argv
rnd = random.Random(SEED)

ORDER = json.load(open(os.path.join(AQUI, "order.json")))
W = {h: (6 if len(h) == 2 else 4 if h[2] == "s" else 12) for h in ORDER}
TOT = sum(W.values())
RN = "AKQJT98765432"
RANKS = "23456789TJQKA"
NAIPE = "♠♥♦♣"  # s h d c (mesma ordem de eq.S)
POS9 = ["UTG", "UTG+1", "MP", "LJ", "HJ", "CO", "BTN", "SB", "BB"]
POS6 = ["LJ", "HJ", "CO", "BTN", "SB", "BB"]
POST = ["SB", "BB", "UTG", "UTG+1", "MP", "LJ", "HJ", "CO", "BTN"]
NOME = {"UTG": "UTG", "UTG+1": "UTG+1", "MP": "MP", "LJ": "LJ", "HJ": "HJ", "CO": "cutoff",
        "BTN": "botão", "SB": "small blind", "BB": "big blind"}
OPEN9 = {"UTG": 13, "UTG+1": 15, "MP": 17, "LJ": 20, "HJ": 24, "CO": 29, "BTN": 42, "SB": 40}
OPEN6 = {"LJ": 19, "HJ": 23, "CO": 29, "BTN": 42, "SB": 40}
DEF_BB = {"UTG": 28, "UTG+1": 30, "MP": 32, "LJ": 35, "HJ": 38, "CO": 42, "BTN": 50, "SB": 55}
PUSH = {"UTG": 11, "UTG+1": 12, "MP": 14, "LJ": 16, "HJ": 19, "CO": 24, "BTN": 33, "SB": 48}
ANTE = 0.1


# ----------------------------------------------------------------- utilidades
def top(pct):
    out, acc = [], 0
    for h in ORDER:
        if acc / TOT * 100 >= pct:
            break
        out.append(h); acc += W[h]
    return out


def faixa(a, b):
    """mãos entre os a% e b% melhores"""
    s = set(top(a)); return [h for h in top(b) if h not in s]


def resumo(rng):
    s = set(rng); partes = []
    pares = [r for r in RN if r + r in s]
    if pares:
        hi, lo = pares[0], pares[-1]
        cont = all(r + r in s for r in RN[RN.index(hi):RN.index(lo) + 1])
        if cont:
            partes.append(f"pares {lo*2}+" if hi == "A" else f"pares {lo*2} a {hi*2}" if hi != lo else f"{hi*2}")
        else:
            partes.append("pares " + ", ".join(p * 2 for p in pares))
    for hi in "AKQJT98765":
        for k in ("s", "o"):
            lows = [lo for lo in RN[RN.index(hi) + 1:] if hi + lo + k in s]
            if not lows:
                continue
            first = RN[RN.index(hi) + 1]
            cont = all(hi + lo + k in s for lo in RN[RN.index(lows[0]):RN.index(lows[-1]) + 1])
            if cont and lows[0] == first:
                partes.append(f"{hi}{lows[-1]}{k}+")
            elif cont and len(lows) > 1:
                partes.append(f"{hi}{lows[0]}{k} a {hi}{lows[-1]}{k}")
            else:
                partes.append(", ".join(hi + lo + k for lo in lows))
    return ", ".join(partes)


def num(x, d=1):
    s = f"{x:.{d}f}".replace(".", ",")
    if d and s.endswith("," + "0" * d):
        s = s[:-(d + 1)]
    return s


def pc(x, d=0):
    return num(x * 100, d)


def fmt(c):
    r = RANKS[c >> 2]
    return ("10" if r == "T" else r) + NAIPE[c & 3]


def cls(h):
    a, b = sorted([h[0] >> 2, h[1] >> 2], reverse=True)
    if a == b:
        return RANKS[a] * 2
    return RANKS[a] + RANKS[b] + ("s" if (h[0] & 3) == (h[1] & 3) else "o")


def r1(x):
    return round(x + 1e-9, 1)


def has_str(ranks):
    m = 0
    for r in ranks:
        m |= 1 << r
    return straight_hi(m) >= 0


# ------------------------------------------------- leitura da mão num board
def info(h, b):
    cards = list(h) + list(b)
    sc = ev7(cards); cat = sc >> 20
    br = sorted({c >> 2 for c in b}, reverse=True); hr = [c >> 2 for c in h]
    pp = hr[0] == hr[1]
    usa = cat >= 1 and (ev7(list(b)) >> 20) < cat if len(b) >= 5 else True
    d = dict(cat=cat, sc=sc, pp=pp)
    d["over"] = pp and hr[0] > br[0] and cat == 1
    d["tp"] = cat == 1 and br[0] in hr
    d["second"] = cat == 1 and len(br) > 1 and br[1] in hr and br[0] not in hr
    d["under"] = cat == 1 and pp and hr[0] < br[0]
    d["usa"] = usa
    fd = False; outs = 0
    if len(b) < 5 and cat < 5:
        for s in range(4):
            if sum(1 for c in cards if c & 3 == s) == 4 and any(c & 3 == s for c in h):
                fd = True
    if len(b) < 5 and cat < 4:
        rs = {c >> 2 for c in cards}; bs = {c >> 2 for c in b}
        for x in range(13):
            if x not in rs and has_str(rs | {x}) and not has_str(bs | {x}):
                outs += 1
    d["fd"] = fd; d["oesd"] = outs >= 2; d["gut"] = outs == 1
    return d


def desc(h, b):
    i = info(h, b); cat = i["cat"]
    hr = sorted([c >> 2 for c in h], reverse=True)
    br = sorted({c >> 2 for c in b}, reverse=True)
    nm = lambda r: "10" if RANKS[r] == "T" else RANKS[r]
    if cat >= 6: base = "full house"
    elif cat == 5: base = "flush"
    elif cat == 4: base = "sequência"
    elif cat == 3: base = "trinca" if not i["pp"] else "set"
    elif cat == 2: base = "dois pares"
    elif i["over"]: base = f"overpair de {RANKS[hr[0]] * 2}"
    elif i["tp"]:
        k = [r for r in hr if r != br[0]]
        base = f"top pair com kicker {nm(k[0])}" if k else "top pair"
    elif i["second"]: base = "segundo par"
    elif i["under"]: base = f"par de {nm(hr[0])} abaixo da mesa"
    elif cat == 1: base = "par baixo"
    else: base = ""
    dr = []
    if i["fd"]: dr.append("flush")
    if i["oesd"]: dr.append("sequência aberta")
    if dr:
        p = "projeto de " + " e ".join(dr)
        return (base + " + " + p) if base else p
    return base or "nada"


def interessante(h, b, rua):
    i = info(h, b)
    if rua == "river":
        return i["cat"] == 1
    return i["cat"] in (1, 2, 3) or i["fd"] or i["oesd"]


VAL = {
    "2p": ("dois pares ou melhor", lambda i: i["cat"] >= 2),
    "tp": ("top pair ou melhor", lambda i: i["cat"] >= 2 or i["tp"] or i["over"]),
    "op": ("overpair ou melhor", lambda i: i["cat"] >= 2 or i["over"]),
}
DRW = {
    "fd": ("projetos de flush", lambda i: i["fd"]),
    "sd": ("projetos de sequência abertos", lambda i: i["oesd"]),
    "fs": ("projetos de flush ou de sequência aberta", lambda i: i["fd"] or i["oesd"]),
}
BLF = {
    "fd": ("projetos de flush que erraram e ficaram sem par", lambda t, r: t["fd"] and r["cat"] == 0),
    "sd": ("projetos de sequência abertos que erraram e ficaram sem par", lambda t, r: t["oesd"] and r["cat"] == 0),
    "fs": ("projetos de flush ou de sequência que erraram e ficaram sem par", lambda t, r: (t["fd"] or t["oesd"]) and r["cat"] == 0),
}


def board(k, dead):
    while True:
        cs = rnd.sample([c for c in range(52) if c not in dead], k)
        if len({c >> 2 for c in cs}) == k:
            return cs


def mesa(need=None):
    if need and need not in POS6:
        return 9, POS9
    n = rnd.choice([9, 9, 6]); return n, (POS9 if n == 9 else POS6)


def opct(n, p):
    return (OPEN9 if n == 9 else OPEN6)[p]


# ----------------------------------------------------------- pré-flop (linhas)
class Pre:
    """Uma linha pré-flop heads-up até o flop (pote simples ou de 3-bet)."""

    def __init__(self, n, L, E, three):
        self.n, self.L, self.E = n, L, E
        o = 2.0 if E <= 20 else 2.2 if E <= 35 else 2.5
        acts = []
        if not three:
            R = rnd.choice(L[:-1])
            if R == "SB":
                C = "BB"
            else:
                later = [p for p in L[L.index(R) + 1:-2]]
                C = "BB" if (not later or rnd.random() < 0.6) else rnd.choice(later)
            pr = opct(n, R)
            self.rng = {R: top(pr)}
            self.txt = {R: f"abriu com os {pr}% melhores ({resumo(top(pr))})"}
            if C == "BB":
                dp = DEF_BB[R]
                self.rng[C] = faixa(5, dp)
                self.txt[C] = f"pagou com as mãos entre os 5% e os {dp}% melhores ({resumo(self.rng[C])})"
            else:
                cp = min(pr, 16)
                self.rng[C] = faixa(4, cp)
                self.txt[C] = f"pagou com as mãos entre os 4% e os {cp}% melhores ({resumo(self.rng[C])})"
            for p in L:
                if p == R: acts.append({"p": p, "a": "raise", "to": o})
                elif p == C: acts.append({"p": p, "a": "call"})
                else: acts.append({"p": p, "a": "fold"})
            fin = o; self.R, self.C = R, C; self.aggr = R
        else:
            R = rnd.choice([p for p in L if p in ("MP", "LJ", "HJ", "CO", "BTN")])
            T = rnd.choice(L[L.index(R) + 1:])
            pr = opct(n, R); tp = 8 if L.index(R) < L.index("HJ") else 12
            t3 = r1(o * (3.0 if POST.index(T) > POST.index(R) else 3.8))
            t3 = round(t3 * 2) / 2
            self.rng = {T: top(tp), R: faixa(3, min(pr, 20))}
            self.txt = {T: f"deu 3-bet com os {tp}% melhores ({resumo(top(tp))})",
                        R: f"abriu e pagou o 3-bet com as mãos entre os 3% e os {min(pr, 20)}% melhores ({resumo(self.rng[R])})"}
            for p in L:
                if p == R: acts.append({"p": p, "a": "raise", "to": o})
                elif p == T: acts.append({"p": p, "a": "raise", "to": t3})
                else: acts.append({"p": p, "a": "fold"})
            acts.append({"p": R, "a": "call"})
            fin = t3; self.R, self.C = R, T; self.aggr = T
        self.acts = acts
        dead = (0.5 if "SB" not in (self.R, self.C) else 0) + (1 if "BB" not in (self.R, self.C) else 0)
        self.pot = r1(n * ANTE + 2 * fin + dead)
        self.left = r1(E - ANTE - fin)
        self.three = three


class Rua:
    """Acompanha pote e stacks pós-flop, e gera as ações do replayer."""

    def __init__(self, pre):
        self.pot = pre.pot; self.left = {pre.R: pre.left, pre.C: pre.left}
        self.acts = list(pre.acts); self.inv = {}

    def nova(self, nome, cartas):
        self.pot = r1(self.pot + sum(self.inv.values())); self.inv = {}
        self.acts.append({"rua": nome, "cartas": [fmt(c) for c in cartas]})

    def check(self, p):
        self.acts.append({"p": p, "a": "check"})

    def bet(self, p, x, raise_=False):
        x = r1(x); ja = self.inv.get(p, 0)
        self.left[p] = r1(self.left[p] - (x - ja)); self.inv[p] = x
        self.acts.append({"p": p, "a": "raise" if raise_ else "bet", "to": x})

    def call(self, p):
        mx = max(self.inv.values()); ja = self.inv.get(p, 0)
        pay = min(mx - ja, self.left[p]); self.left[p] = r1(self.left[p] - pay); self.inv[p] = r1(ja + pay)
        self.acts.append({"p": p, "a": "call"})

    def allin(self, p):
        self.inv[p] = r1(self.inv.get(p, 0) + self.left[p]); self.left[p] = 0
        self.acts.append({"p": p, "a": "allin"})

    def agora(self):
        return r1(self.pot + sum(self.inv.values()))


def nivel(m):
    m = round(abs(m) * 100, 1)
    if m >= 8: return "Fácil" if m <= 30 else None
    if 3 <= m <= 7: return "Médio"
    if 1 <= m <= 2.5: return "Difícil"
    return None


TENT = {"Fácil": 1, "Médio": 2, "Difícil": 3}


# -------------------------------------------------- opções pagar/foldar
def ops_cf(pagar, nv_, c):
    lado = "pagar" if pagar else "foldar"
    d = 1 if nv_ == "Difícil" else 0
    E, N = pc(c["e"], d), pc(c["need"], d)
    conta = (f"Sua equidade contra esse range é {E}% e você precisa de {N}% "
             f"(paga {num(c['call'])} bb para um pote final de {num(c['pf'])} bb).")
    f = lambda t: t.format(**c, N=N)
    if pagar:
        bom = ["Pagar: contra {nv} combos de valor e {nb} de {blf}, {mao} tem a equidade que o preço pede",
               "Pagar: o preço pede só {N}%, e {mao} passa disso contra esse range",
               "Pagar: os {nb} combos de {blf} no range dele bastam para {mao} pagar esse preço"]
        fraco = ["Pagar: {mao} é boa demais para largar aqui", "Pagar: ele pode estar blefando",
                 "Pagar: já tem muita ficha no pote para desistir agora"]
        tent = ["Foldar: ele tem {nv} combos de valor, e isso é demais para {mao}",
                "Foldar: {mao} perde para quase tudo que paga ou aposta assim"]
        mito = ["Foldar: com {mao}, nunca vale arriscar tanto", "Foldar e esperar uma mão melhor"]
        quinto = ("Foldar: ele nunca {verbo} aqui com projeto", 0)
    else:
        bom = ["Foldar: contra {nv} combos de valor e só {nb} de {blf}, {mao} não tem a equidade que o preço pede",
               "Foldar: o preço pede {N}%, e {mao} fica abaixo disso contra esse range",
               "Foldar: somando valor e {blf}, {mao} ganha menos vezes do que o preço exige"]
        fraco = ["Foldar: {aposta} assim quase sempre é mão forte", "Foldar: é melhor esperar um spot mais claro",
                 "Foldar: perder esse pote deixaria você curto demais"]
        tent = ["Pagar: o range dele tem {nb} combos de {blf}, então {mao} está na frente muitas vezes",
                "Pagar: o pote está grande, então qualquer par já vale o call"]
        mito = ["Pagar: depois de investir tanto, não dá para largar {mao}",
                "Pagar: quem {verbo} assim está sempre blefando"]
        quinto = ("Pagar: {mao} ganha de todos os projetos dele", 1)
    return [
        [f(rnd.choice(bom)), 10, "Certo. " + conta + f" A diferença é de {num(c['m']*100, 1)} pontos a favor de {lado}."],
        [f(rnd.choice(fraco)), 4, f"A ação está certa ({lado}), mas o motivo é fraco: quem decide é a equidade contra o range e o preço do pote. " + conta],
        [f(rnd.choice(tent)), TENT[nv_], f"Parece técnico, mas a conta manda {lado}. " + conta],
        [f(rnd.choice(mito)), 0, f"Esse raciocínio não usa o range nem o preço. O certo é {lado}. " + conta],
        [f(quinto[0]), quinto[1], f"Não é isso que decide. O certo é {lado}. " + conta],
    ]


def ops_shove(shove, nv_, c):
    lado = "ir all-in" if shove else "foldar"
    d = 1 if nv_ == "Difícil" else 0
    conta = (f"Todos foldam {pc(c['pf'])}% das vezes e você leva {num(c['dead'])} bb. Quando pagam, sua equidade média é "
             f"{pc(c['ea'], d)}% e você precisaria de {pc(c['es'], d)}%. EV do all-in: {'+' if c['ev'] >= 0 else ''}{num(c['ev'], 2)} bb (o fold vale 0).")
    f = lambda t: t.format(**c)
    if shove:
        bom = ["All-in: o fold equity somado à equidade de {hand} quando pagam deixa o shove lucrativo",
               "All-in: com essas faixas de call, quem paga não paga o bastante para tornar o shove ruim",
               "All-in: o pote que você rouba compensa as vezes em que pagam e {hand} está atrás"]
        fraco = ["All-in: {hand} é boa demais para foldar", "All-in: com {S} bb não dá para esperar"]
        tent = ["Foldar: com {k} jogador(es) para falar, alguém vai pagar e {hand} fica atrás",
                "Foldar: quem paga tem range melhor que {hand}, então o shove perde"]
        mito = ["Foldar: só vou all-in com par ou ás forte", "Foldar e esperar uma posição melhor"]
        quinto = ("Foldar: ninguém folda para um all-in de {S} bb", 0)
    else:
        bom = ["Foldar: as vezes em que pagam custam mais do que o pote que você rouba",
               "Foldar: com essas faixas de call, {hand} perde dinheiro no all-in",
               "Foldar: o fold equity não compensa a equidade de {hand} quando pagam"]
        fraco = ["Foldar: é melhor esperar uma mão melhor", "Foldar: {hand} é fraca demais"]
        tent = ["All-in: com {S} bb, o fold equity sozinho já paga o shove",
                "All-in: {hand} tem boa equidade contra quem paga, então o shove ganha"]
        mito = ["All-in: com stack curto, qualquer mão serve", "All-in: ninguém paga sem mão premium"]
        quinto = ("All-in: {hand} é boa demais para foldar", 1)
    return [
        [f(rnd.choice(bom)), 10, "Certo. " + conta],
        [f(rnd.choice(fraco)), 4, f"A ação está certa ({lado}), mas o motivo é fraco: quem decide é o fold equity e a equidade quando pagam. " + conta],
        [f(rnd.choice(tent)), TENT[nv_], f"Parece técnico, mas a conta manda {lado}. " + conta],
        [f(rnd.choice(mito)), 0, f"Esse raciocínio não usa as faixas nem o pote. O certo é {lado}. " + conta],
        [f(quinto[0]), quinto[1], f"Não é isso que decide. O certo é {lado}. " + conta],
    ]


# ------------------------------------------------------- spots pós-flop
def villain_range(pre, vil, b, rua, hero, vk, dk):
    dead = set(hero) | set(b)
    base = rcombos(pre.rng[vil], dead)
    val, blf = [], []
    for v in base:
        i = info(v, b)
        if VAL[vk][1](i):
            val.append(v); continue
        if rua == "river":
            if BLF[dk][1](info(v, b[:4]), i): blf.append(v)
        elif DRW[dk][1](i):
            blf.append(v)
    return val, blf


def pos_spot(rua):
    n, L = mesa()
    if rua == "flop":
        three = rnd.random() < 0.35
        E = rnd.randint(30, 60) if three else rnd.randint(10, 25)
    else:
        three = rnd.random() < 0.3
        E = rnd.randint(30, 60) if three else rnd.randint(15, 60)
    pre = Pre(n, L, E, three)
    hero = rnd.choice([pre.R, pre.C]); vil = pre.C if hero == pre.R else pre.R
    oop = min((hero, vil), key=POST.index); ip = vil if oop == hero else hero
    k = {"flop": 3, "turn": 4, "river": 5}[rua]
    b = board(k, set())
    if rua == "river" and ((ev7(b) >> 20) >= 4):
        return None
    hc = [h for h in rcombos(pre.rng[hero], set(b)) if interessante(h, b, rua)]
    if not hc:
        return None
    h = rnd.choice(hc)
    st = Rua(pre)
    st.nova("Flop", b[:3])
    aggr = pre.aggr; caller = vil if aggr == hero else hero
    tipo = "all-in"
    if rua == "flop":
        if hero == ip:
            if rnd.random() < 0.6:
                st.check(vil); st.bet(hero, st.agora() * rnd.choice([0.33, 0.5]))
                if st.left[hero] <= 0: return None
                st.allin(vil); tipo = "check-raise all-in"
            else:
                st.allin(vil)
        else:
            if rnd.random() < 0.5:
                st.check(hero); st.allin(vil)
            else:
                st.bet(hero, st.agora() * rnd.choice([0.33, 0.5]))
                if st.left[hero] <= 0: return None
                st.allin(vil); tipo = "raise all-in"
        A = st.inv[vil]; base_pot = st.pot + st.inv.get(hero, 0)
        lim = 2.4 if tipo != "all-in" else 2.0
        if A > lim * base_pot or A < 0.4 * st.pot:
            return None
    else:
        fb = rnd.choice([0.33, 0.5, 0.66])
        if aggr == oop:
            st.bet(aggr, st.pot * fb); st.call(caller)
        else:
            st.check(oop); st.bet(aggr, st.pot * fb); st.call(caller)
        if min(st.left.values()) <= 0:
            return None
        st.nova("Turn", b[3:4])
        if rua == "turn":
            if vil == oop:
                if rnd.random() < 0.5:
                    st.allin(vil)
                else:
                    st.check(vil); st.bet(hero, st.pot * rnd.choice([0.5, 0.66])); st.allin(vil); tipo = "check-raise all-in"
            else:
                if rnd.random() < 0.6:
                    st.check(hero); st.allin(vil)
                else:
                    st.bet(hero, st.pot * rnd.choice([0.5, 0.66])); st.allin(vil); tipo = "raise all-in"
            if st.left[hero] <= 0:
                return None
            A = st.inv[vil]; base_pot = st.pot + st.inv.get(hero, 0)
            lim = 2.2 if tipo != "all-in" else 1.6
            if A > lim * base_pot or A < 0.5 * st.pot:
                return None
        else:
            if rnd.random() < 0.5 and min(st.left.values()) > st.pot * 1.4:
                tb = 0.5
                if aggr == oop:
                    st.bet(aggr, st.pot * tb); st.call(caller)
                else:
                    st.check(oop); st.bet(aggr, st.pot * tb); st.call(caller)
            else:
                st.check(oop); st.check(ip)
            st.nova("River", b[4:5])
            if hero == oop:
                st.check(hero)
            fr = rnd.choice([0.5, 0.66, 0.75, 1.0, 1.25])
            bt = r1(st.pot * fr)
            if bt >= st.left[vil] * 0.85:
                st.allin(vil); tipo = "all-in"
            else:
                st.bet(vil, bt); tipo = f"aposta de {round(bt / st.pot * 100)}% do pote"
            if st.left[hero] <= 0:
                return None
    # decisão do hero
    ja = st.inv.get(hero, 0); A = st.inv[vil]
    call = r1(min(A - ja, st.left[hero]))
    if call <= 0:
        return None
    pf = r1(st.agora() + call)
    need = call / pf
    vk = rnd.choice(["2p", "tp", "op"] if (vil == pre.aggr) else ["2p", "tp"])
    dk = rnd.choice(["fd", "sd", "fs"])
    val, blf = villain_range(pre, vil, b, rua, h, vk, dk)
    if len(val) < 3 or len(blf) < 3:
        return None
    rng = val + blf
    # filtro rápido (Monte Carlo grosso) antes da conta exata no flop
    e = eq_board(h, rng, b)
    m = e - need
    nv_ = nivel(m)
    if not nv_:
        return None
    ev_val = eq_board(h, val, b)
    return dict(rua=rua, n=n, L=L, E=E, pre=pre, hero=hero, vil=vil, h=h, b=b, st=st, tipo=tipo,
                call=call, pf=pf, need=need, e=e, m=m, nivel=nv_, val=val, blf=blf, vk=vk, dk=dk, ev_val=ev_val)


def monta_pos(s, idx):
    pre, hero, vil, h, b, rua = s["pre"], s["hero"], s["vil"], s["h"], s["b"], s["rua"]
    mao = desc(h, b); pagar = s["m"] > 0
    blf = "blefes" if rua == "river" else "projetos"
    nvn, nbn = len(s["val"]), len(s["blf"])
    dtxt = (BLF if rua == "river" else DRW)[s["dk"]][0]
    vtxt = VAL[s["vk"]][0]
    rua_nome = {"flop": "Flop", "turn": "Turn", "river": "River"}[rua]
    verbo = "aposta" if rua == "river" and s["tipo"] != "all-in" else "vai all-in"
    aposta = "aposta grande" if verbo == "aposta" else "all-in"
    c = dict(mao=mao, nv=nvn, nb=nbn, blf=blf, call=s["call"], pf=s["pf"], e=s["e"], need=s["need"], m=abs(s["m"]),
             verbo=verbo, aposta=aposta)
    ops = ops_cf(pagar, s["nivel"], c)
    cartas_b = " ".join(fmt(x) for x in b)
    acao = {"all-in": "vai all-in", "check-raise all-in": "dá check-raise all-in",
            "raise all-in": "aumenta all-in"}.get(s["tipo"], s["tipo"].replace("aposta de", "aposta"))
    perg = (f"Mesa {cartas_b}. O {NOME[vil]} {pre.txt[vil]} e agora {acao}. "
            f"Range dele aqui: {vtxt} e {dtxt} ({nvn} combos de valor, {nbn} de {blf}). Você tem {mao}. Paga ou folda?")
    d = 1 if s["nivel"] == "Difícil" else 0
    com = (f"Conta feita carta a carta: {pc(s['e'], d)}% de equidade contra {pc(s['need'], d)}% necessários. "
           f"Os {blf} são {round(nbn / (nvn + nbn) * 100)}% do range dele. Contra só a parte de valor, sua equidade cairia para {pc(s['ev_val'])}%.")
    if s["nivel"] == "Difícil":
        com += f" É um spot no limite: se ele tiver um pouco {'menos' if pagar else 'mais'} {blf} do que isso, a decisão muda."
    elif pagar:
        com += " O que sustenta o call são os " + blf + " no range dele, não a força absoluta da sua mão."
    else:
        com += " Mesmo com alguns " + blf + " no range, o preço não compensa."
    if s["pre"].three:
        com += " Pote de 3-bet: os ranges já chegam mais fortes ao flop."
    tit_tipo = {"all-in": "o all-in", "check-raise all-in": "o check-raise all-in", "raise all-in": "o raise all-in"}.get(
        s["tipo"], "a aposta")
    tit = f"{rua_nome}: {mao} contra {tit_tipo} do {NOME[vil]} ({s['E']} bb)"
    hid = f"{rua[0]}{idx:03d}-{cls(h).lower()}-{hero.lower().replace('+', '1')}-{s['E']}"
    acts = s["st"].acts + [{"p": hero, "a": "pensa"}]
    ante_txt = "ante 0,1"
    return dict(id=hid, titulo=tit, nivel=s["nivel"], data=DATA,
                mesa=f"Mesa de {s['n']} · {s['E']} bb efetivos · {ante_txt} · {'pote de 3-bet' if pre.three else 'pote simples'} · Nível {s['nivel'].lower()}",
                jogadores=s["n"], stacks={"*": s["E"] + rnd.choice([0, 5, 12]), hero: s["E"], vil: s["E"]},
                blinds=[0.5, 1], ante=ANTE, hero=hero, cartas=[fmt(x) for x in h], acoes=acts, board=[],
                pergunta=perg, opcoes=ops, comentario=com)


# --------------------------------------------------------- spots pré-flop
def ev_shove(h, S, n, contrib, hero, callers):
    """callers: [(pos, classes)] na ordem em que falam. Só o primeiro call conta."""
    dead = set(h)
    hero_in = contrib.get(hero, 0)
    D = sum(v for p, v in contrib.items() if p != hero)
    Pf = 1.0; parts = []; cache = {}
    for pos, cl in callers:
        cmb = rcombos(cl, dead); p = len(cmb) / 1225
        key = tuple(cl)
        if key not in cache:
            cache[key] = eq_pre(h, cmb, 40000, rnd)
        e = cache[key]
        Pot = n * ANTE + (D - contrib.get(pos, 0)) + 2 * (S - ANTE)
        parts.append((Pf * p, e, Pot)); Pf *= (1 - p)
    win = n * ANTE - ANTE + D
    evf = -(ANTE + hero_in)
    evs = Pf * win + sum(P * (e * Pot - S) for P, e, Pot in parts)
    sp = sum(P * Pot for P, e, Pot in parts)
    es = (evf - Pf * win + S * sum(P for P, _, _ in parts)) / sp
    ea = sum(P * e * Pot for P, e, Pot in parts) / sp
    return dict(ev=evs - evf, es=es, ea=ea, pf=Pf, dead=win + ANTE + hero_in)


def mao_rand(classes=None):
    cl = rnd.choice(classes or ORDER[:130])
    return rnd.choice(classe_combos(cl)), cl


def pf_open(pos):
    n, L = mesa(pos)
    S = rnd.randint(8, 15)
    h, cl = mao_rand()
    atras = L[L.index(pos) + 1:]
    bbp = PUSH[pos] * (12 / S) ** 0.4 * 0.75
    pct = {"BB": max(6, round(bbp)), "SB": max(5, round(bbp * 0.7))}
    outro = max(4, round(bbp * 0.5))
    callers = [(p, top(pct.get(p, outro))) for p in atras]
    contrib = {"SB": 0.5, "BB": 1}
    r = ev_shove(h, S, n, contrib, pos, callers)
    m = r["ea"] - r["es"]; nv_ = nivel(m)
    if not nv_:
        return None
    grupos = []
    if any(p not in ("SB", "BB") for p in atras):
        grupos.append(f"quem está entre você e os blinds paga com {outro}% ({resumo(top(outro))})")
    if "SB" in atras and pos != "SB":
        grupos.append(f"o small blind com {pct['SB']}% ({resumo(top(pct['SB']))})")
    grupos.append(f"o big blind com {pct['BB']}% ({resumo(top(pct['BB']))})")
    perg = (f"Todos foldaram até você, no {NOME[pos]}, com {S} bb. Faixas de call contra o seu all-in: " + "; ".join(grupos)
            + ". All-in ou fold?")
    acts = [{"p": p, "a": "fold"} for p in L[:L.index(pos)]] + [{"p": pos, "a": "pensa"}]
    c = dict(r, hand=cl, S=S, k=len(atras))
    return dict(kind="open", tit=f"{cl} com {S} bb no {NOME[pos]}: all-in ou fold?", hero=pos, n=n, L=L, S=S, h=h, cl=cl,
                nivel=nv_, m=m, acts=acts, perg=perg, ops=ops_shove(r["ev"] > 0, nv_, c), r=r, stacks={"*": S + rnd.choice([3, 8, 15]), pos: S},
                com=f"EV do all-in: {'+' if r['ev'] >= 0 else ''}{num(r['ev'], 2)} bb. A conta considera só o primeiro jogador que paga (overcalls são raros com essas faixas)."
                    + (" Está perto do limite: se a mesa pagar mais largo, o all-in piora." if nv_ == "Difícil" and r["ev"] > 0 else
                       " Está perto do limite: se a mesa foldar mais, o all-in passa a valer." if nv_ == "Difícil" else ""))


def pf_vs_allin(hero_pos, vil_pos):
    n, L = mesa()
    if hero_pos not in L or vil_pos not in L:
        return None
    S = rnd.randint(8, 15)
    pct = round(PUSH[vil_pos] * (1.2 if n == 6 else 1) * (12 / S) ** 0.45)
    rng = top(pct)
    h, cl = mao_rand(ORDER[:120])
    vc = rcombos(rng, set(h))
    e = eq_pre(h, vc, 40000, rnd)
    hin = 0.5 if hero_pos == "SB" else 0
    call = r1(S - ANTE - hin)
    dead = (1 if hero_pos == "SB" else 1.5)
    pf = r1(2 * (S - ANTE) + n * ANTE + dead)
    need = call / pf; m = e - need; nv_ = nivel(m)
    if not nv_:
        return None
    resto = "o big blind" if hero_pos == "SB" else "os blinds"
    perg = (f"O {NOME[vil_pos]} vai all-in com {S} bb e cerca de {pct}% das mãos ({resumo(rng)}). Você está no {NOME[hero_pos]} "
            f"com {cl}; considere que {resto} folda{'m' if hero_pos != 'SB' else ''} depois. Paga ou folda?")
    acts = []
    for p in L:
        if p == vil_pos: acts.append({"p": p, "a": "allin"})
        elif p == hero_pos: acts.append({"p": p, "a": "pensa"}); break
        else: acts.append({"p": p, "a": "fold"})
    c = dict(mao=cl, nv=len(vc), nb=0, blf="blefes", call=call, pf=pf, e=e, need=need, m=abs(m),
             verbo="vai all-in", aposta="all-in")
    ops = ops_cf(m > 0, nv_, c)
    # troca frases que falam de combos de valor/projetos (não se aplicam ao pré-flop)
    for o in ops:
        o[0] = (o[0].replace(f"contra {len(vc)} combos de valor e 0 de blefes, ", "contra esse range, ")
                .replace(f"contra {len(vc)} combos de valor e só 0 de blefes, ", "contra esse range, ")
                .replace("os 0 combos de blefes no range dele bastam para", "o range largo dele basta para")
                .replace("somando valor e blefes, ", "contra esse range, ")
                .replace(f"ele tem {len(vc)} combos de valor, e isso é demais para", "o range dele é forte demais para")
                .replace("o range dele tem 0 combos de blefes, então", "o range dele é largo, então")
                .replace("ganha de todos os projetos dele", "está na frente da maioria das mãos dele")
                .replace("ele nunca vai all-in aqui com projeto", "ele só vai all-in com mão forte"))
    d = 1 if nv_ == "Difícil" else 0
    return dict(kind="vs", tit=f"{cl} no {NOME[hero_pos]} contra o all-in do {NOME[vil_pos]} ({S} bb)", hero=hero_pos, n=n, L=L, S=S,
                h=h, cl=cl, nivel=nv_, m=m, acts=acts, perg=perg, ops=ops, stacks={"*": S + rnd.choice([4, 10]), hero_pos: S, vil_pos: S},
                com=f"Equidade de {pc(e, d)}% contra {pc(need, d)}% necessários (Monte Carlo, 40 mil simulações). Em ChipEV; perto da premiação (ICM) o call precisa de mais equidade.")


def pf_reshove():
    n, L = mesa()
    hero = rnd.choice(["CO", "BTN", "SB", "BB"])
    cand = [p for p in L[:L.index(hero)] if p not in ("SB", "BB")]
    if not cand:
        return None
    V = rnd.choice(cand)
    S = rnd.randint(13, 25); o = 2.0 if S < 20 else 2.2
    op_ = opct(n, V)
    cp = min(op_, round(4 + 100 / S))
    atras = L[L.index(hero) + 1:]
    bp = max(3, cp - 4)
    callers = [(p, top(bp)) for p in atras] + [(V, top(cp))]
    h, cl = mao_rand(ORDER[:110])
    if set(cls(h) for _ in [0]) & set(top(3)):
        return None
    contrib = {"SB": 0.5, "BB": 1, V: o}
    r = ev_shove(h, S, n, contrib, hero, callers)
    m = r["ea"] - r["es"]; nv_ = nivel(m)
    if not nv_:
        return None
    acts = []
    for p in L:
        if p == V: acts.append({"p": p, "a": "raise", "to": o})
        elif p == hero: acts.append({"p": p, "a": "pensa"}); break
        else: acts.append({"p": p, "a": "fold"})
    g = f"o {NOME[V]} abriu para {num(o)} bb com os {op_}% melhores e paga o seu all-in com {cp}% ({resumo(top(cp))})"
    if atras:
        g += f"; quem está atrás de você paga com {bp}% ({resumo(top(bp))})"
    perg = f"Você tem {S} bb no {NOME[hero]}. {g[0].upper() + g[1:]}. All-in (reshove) ou fold?"
    c = dict(r, hand=cl, S=S, k=len(atras) + 1)
    return dict(kind="re", tit=f"{cl} no {NOME[hero]} contra o raise do {NOME[V]} ({S} bb)", hero=hero, n=n, L=L, S=S, h=h, cl=cl,
                nivel=nv_, m=m, acts=acts, perg=perg, ops=ops_shove(r["ev"] > 0, nv_, c),
                stacks={"*": S + rnd.choice([4, 10]), hero: S, V: S + rnd.choice([0, 6])},
                com=f"EV do reshove: {'+' if r['ev'] >= 0 else ''}{num(r['ev'], 2)} bb contra 0 do fold. O raise dele deixa {num(o)} bb a mais no pote, e isso é o que paga os folds. Conta em ChipEV, considerando só o primeiro call.")


def monta_pf(s, idx):
    hid = f"p{idx:03d}-{s['cl'].lower()}-{s['hero'].lower().replace('+', '1')}-{s['S']}"
    return dict(id=hid, titulo=s["tit"], nivel=s["nivel"], data=DATA,
                mesa=f"Mesa de {s['n']} · {s['S']} bb · ante 0,1 · ChipEV · Nível {s['nivel'].lower()}",
                jogadores=s["n"], stacks=s["stacks"], blinds=[0.5, 1], ante=ANTE, hero=s["hero"],
                cartas=[fmt(x) for x in s["h"]], acoes=s["acts"], board=[], pergunta=s["perg"], opcoes=s["ops"],
                comentario=s["com"])


# ------------------------------------------------------------------ checagem
def simula(mao):
    """Refaz a conta do replayer (mao.html) e devolve stacks e pote finais."""
    POSN = {6: POS6, 9: POS9}[mao["jogadores"]]
    st = {p: mao["stacks"].get(p, mao["stacks"]["*"]) for p in POSN}
    inv = {p: 0 for p in POSN}; pot = 0
    def put(p, to):
        nonlocal pot
        d = to - inv[p]; st[p] -= d; inv[p] = to; pot += d
    put("SB", 0.5); put("BB", 1)
    for p in POSN:
        st[p] -= mao["ante"]; pot += mao["ante"]
    mx = 1
    for a in mao["acoes"]:
        if "rua" in a:
            inv = {p: 0 for p in POSN}; mx = 0; continue
        p = a["p"]
        if a["a"] in ("fold", "check", "pensa"):
            continue
        if a["a"] == "allin": to = inv[p] + st[p]
        elif a["a"] == "call": to = min(mx, inv[p] + st[p])
        else: to = a["to"]
        if a["a"] != "call": mx = max(mx, to)
        put(p, to)
        assert st[p] >= -1e-6, (mao["id"], p, st[p])
    return st, round(pot, 2), mx, inv


# ------------------------------------------------------------------- principal
def main():
    LP = os.path.join(RAIZ, "maos", "lista.json")
    lista = json.load(open(LP))
    ids = {x["id"] for x in lista} | {f[:-5] for f in os.listdir(os.path.join(RAIZ, "maos")) if f.endswith(".json")}
    base = {k: max([int(x["id"][1:4]) for x in lista if x["id"][:1] == k and x["id"][1:4].isdigit()] or [0]) for k in "pftr"}
    novas = []
    quota = {"pre": {"Fácil": 3, "Médio": 4, "Difícil": 3}, "flop": {"Fácil": 4, "Médio": 5, "Difícil": 4},
             "turn": {"Fácil": 4, "Médio": 5, "Difícil": 4}, "river": {"Fácil": 5, "Médio": 5, "Difícil": 4}}
    usados = set()
    # pré-flop: 6 open-shoves (UTG, MP, HJ, CO, BTN, SB), SB x BTN, BTN x CO, 2 reshoves
    plano = [("open", "UTG"), ("open", "MP"), ("open", "HJ"), ("open", "CO"), ("open", "BTN"), ("open", "SB"),
             ("vs", ("SB", "BTN")), ("vs", ("BTN", "CO")), ("re", None), ("re", None)]
    for kind, arg in plano:
        for tent in range(400):
            s = pf_open(arg) if kind == "open" else pf_vs_allin(*arg) if kind == "vs" else pf_reshove()
            if not s or (s["cl"], "pre") in usados:
                continue
            if quota["pre"][s["nivel"]] <= 0 and tent < 300:
                continue
            quota["pre"][s["nivel"]] -= 1; usados.add((s["cl"], "pre"))
            base["p"] += 1; m = monta_pf(s, base["p"])
            if m["id"] in ids: continue
            novas.append(("pre", m)); ids.add(m["id"]); print("pre", m["id"], s["nivel"], round(s["m"] * 100, 1), flush=True)
            break
    alvo = {"flop": 13, "turn": 13, "river": 14}
    for rua, k in alvo.items():
        feitas = 0; tent = 0; heroes = {}
        while feitas < k and tent < 6000:
            tent += 1
            s = pos_spot(rua)
            if not s:
                continue
            c = cls(s["h"])
            if (c, rua) in usados or heroes.get(s["hero"], 0) >= 3:
                continue
            if quota[rua][s["nivel"]] <= 0 and tent < 4000:
                continue
            quota[rua][s["nivel"]] -= 1; usados.add((c, rua)); heroes[s["hero"]] = heroes.get(s["hero"], 0) + 1
            base[rua[0]] += 1; m = monta_pos(s, base[rua[0]])
            if m["id"] in ids: continue
            st_, pot, mx, inv = simula(m)
            assert abs(pot - (s["pf"] - s["call"])) < 0.051, (m["id"], pot, s["pf"], s["call"])
            novas.append((rua, m)); ids.add(m["id"]); feitas += 1
            print(rua, m["id"], s["nivel"], round(s["m"] * 100, 1), s["tipo"], flush=True)
    from collections import Counter
    print(Counter(r for r, _ in novas), Counter(m["nivel"] for _, m in novas))
    ordem = [m for _, m in novas]; rnd.shuffle(ordem)
    if WRITE:
        for m in ordem:
            json.dump(m, open(os.path.join(RAIZ, "maos", m["id"] + ".json"), "w"), ensure_ascii=False, indent=1)
            lista.append({"id": m["id"], "titulo": m["titulo"], "pergunta": m["pergunta"], "nivel": m["nivel"], "data": DATA})
        json.dump(lista, open(LP, "w"), ensure_ascii=False, indent=1)
    else:
        json.dump(ordem, open(os.path.join(AQUI, "out2.json"), "w"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
