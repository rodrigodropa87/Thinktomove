"""Opções do quiz de pagar/foldar contra all-in.

Seis opções, três para cada lado (pagar e foldar), para que contar as
opções não entregue a resposta. Os motivos saem de listas variadas, e os
motivos "bons" dos dois lados soam igualmente técnicos: quem acerta precisa
pensar no range e no preço, não reconhecer a frase da resposta certa.

Pontos:
  decisão certa + motivo certo ........ 10
  decisão certa + motivo meia-verdade .. 5
  decisão certa + motivo errado ........ 3
  decisão errada + motivo tentador ..... 4 (difícil), 2 (médio), 0 (fácil)
  decisão errada + mitos ............... 0
"""

PAGAR_BOM = [
    "Pagar: contra os {p}% do {v}, {h} tem equidade suficiente para esse preço",
    "Pagar: o range do {v} é largo o bastante para {h} ir bem contra ele",
    "Pagar: o pote já paga boa parte do risco, e {h} não fica tão atrás desse range",
    "Pagar: com {st} bb, o {v} empurra muitas mãos que {h} enfrenta bem",
    "Pagar: o desconto do blind deixa o call barato contra um range desse tamanho",
]
PAGAR_MEIO = [
    "Pagar: com {st} bb o stack é curto, então não dá para esperar",
    "Pagar: o {v} está roubando os blinds, então {h} deve estar na frente",
    "Pagar: quem vai all-in com {st} bb quase nunca tem mão forte",
]
PAGAR_MITO = [
    "Pagar, porque já tem 1 bb seu no pote",
    "Pagar: o big blind precisa defender sempre",
    "Pagar: {h} é uma mão bonita demais para foldar",
    "Pagar: dobrar agora é a única forma de chegar à premiação",
]
FOLD_BOM = [
    "Foldar: contra os {p}% do {v}, {h} não tem equidade suficiente para esse preço",
    "Foldar: o range do {v} é apertado demais para {h}",
    "Foldar: {h} fica atrás de boa parte das mãos que o {v} empurra",
    "Foldar: mesmo com o desconto do blind, o preço não compensa contra esse range",
]
FOLD_MEIO = [
    "Foldar: é melhor esperar um spot melhor",
    "Foldar: o {v} raramente vai all-in com mão fraca dessa posição",
    "Foldar: perder aqui deixa você com muito pouco",
]
FOLD_MITO = [
    "Foldar só porque nunca vale arriscar o torneio",
    "Foldar: contra all-in, só se paga com par alto ou AK",
    "Foldar: no torneio, quem paga all-in sempre leva a pior",
    "Foldar: é melhor deixar o {v} levar e jogar a próxima",
]

PONTOS_TENTADOR = {"Fácil": 0, "Médio": 2, "Difícil": 4}


def montar(rnd, hand, vil, pct, st, E, N, pagar, nivel, call, pot):
    """rnd: random.Random; vil: nome do vilão como aparece no texto."""
    f = lambda t: t.format(h=hand, v=vil, p=pct, st=st)
    num = lambda x: str(round(x, 1)).replace(".", ",")
    conta = (f"Você tem cerca de {E}% de equidade contra esse range e precisa de {N}% "
             f"(paga {num(call)} bb para um pote final de {num(pot)} bb).")
    if pagar:
        bom, meio, mito, t_bom, t_mito = PAGAR_BOM, PAGAR_MEIO, PAGAR_MITO, FOLD_BOM, FOLD_MITO
        lado, outro = "pagar", "foldar"
    else:
        bom, meio, mito, t_bom, t_mito = FOLD_BOM, FOLD_MEIO, FOLD_MITO, PAGAR_BOM, PAGAR_MITO
        lado, outro = "foldar", "pagar"
    ok = lambda L: [t for t in L if not ("apertado" in t and pct >= 25) and not ("largo" in t and pct < 20)]
    bom, t_bom = ok(bom), ok(t_bom)
    m2 = rnd.sample(t_mito, 2)
    ops = [
        [f(rnd.choice(bom)), 10, "Certo. " + conta],
        [f(rnd.choice(meio)), 5, f"A decisão é {lado}, mas esse motivo é só meia-verdade. O que decide é a equidade contra o range e o preço do pote. " + conta],
        [f(rnd.choice(mito)), 3, f"A decisão é {lado}, mas pelo motivo errado. " + conta],
        [f(rnd.choice(t_bom)), PONTOS_TENTADOR[nivel], f"Parece técnico, mas a conta diz {lado}. " + conta],
        [f(m2[0]), 0, f"Esse raciocínio não ajuda: o certo aqui é {lado}. " + conta],
        [f(m2[1]), 0, f"Esse raciocínio não ajuda: o certo aqui é {lado}. " + conta],
    ]
    return ops
