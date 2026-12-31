R="/home/claude/repo/site/"
def pag(arq,tit,desc,og,cores,id,aula,eps,titeps,pe=""):
    import json
    css=";".join(f"--{k}:{v}" for k,v in cores.items())
    cfg=json.dumps(dict(id=id,v=5,tit=titeps,aula=aula,eps=eps,pe=pe),ensure_ascii=False).replace("</","<\\/")
    open(R+arq,"w").write(f'''<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{tit} · ThinktoMove</title><script src="/fb.js" defer></script>
<meta name="description" content="{desc}"><meta property="og:title" content="{tit}"><meta property="og:description" content="{desc}"><meta property="og:image" content="https://thinktomove.com.br/og.jpg"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<style>:root{{{css}}}</style><link rel="stylesheet" href="/maos/treino-solver.css?v=5"></head><body><main><a class="top" href="/">Thinkto<span>Move</span></a><div id="t"></div></main>
<script>window.TREINO={cfg}</script><script src="/erros.js?v=6"></script><script src="/maos/treino-solver.js?v=5"></script></body></html>
''')
V=dict(bg="#052419",ac="#5ee7b0",cr="#effcf4",tx="#06281b",f1="#0f6b4a",f2="#0a4632")
M=dict(bg="#33091a",ac="#ffb0c6",cr="#fff4ec",tx="#3a0b1d",f1="#8f2747",f2="#5f1630")
L=dict(bg="#2b1204",ac="#ffb173",cr="#fff5e6",tx="#331400",f1="#0f5f45",f2="#0a4031")
COMO='''<h2>Como funciona</h2><p>A mesa roda a mão do começo ao fim: pré-flop, flop, turn e river. Ela para em cada decisão sua e mostra sete respostas: cinco muito parecidas, com EVs próximos, e duas longe do alvo.</p><p>Vale 10 a que fica mais perto do solver. As outras valem menos conforme a distância: 70% check com 30% de aposta não é o mesmo que meio a meio. No caminho entram charadas de número, como quanto ele larga, a sua equidade e quanto custa um erro em EV.</p>'''
FONTE='''<h2>De onde vêm as respostas</h2><p>Cada flop foi resolvido no postflop-solver, com os tamanhos de aposta que aparecem nas opções. O pré-flop usa faixas de referência, montadas por nós: não é solução de solver.%s</p>'''
if __name__=="__main__":
    import json,os,glob
    ok=lambda n:os.path.exists(R+f"maos/solver/{n}.json")
    N=lambda n:len(json.load(open(R+f"maos/solver/{n}.json")))
    def eps(L): return [dict(arq=a,t=t,d=d,n=N(a)) for a,t,d in L if ok(a)]
    pag("curso-blind-war.html","Curso Blind War","Small contra big, do flop ao river: 5 episódios e 100 mãos calculadas em solver.","",V,"bw",f'''<h1>Curso Blind War <span>small contra big</span></h1><p>Todo mundo largou e sobrou a guerra dos blinds. Aqui os ranges são muito largos: quase ninguém tem mão feita, e quem entende quem está apertado leva o pote.</p>
<h2>Jogar sem ser explorado</h2><p><b>No small</b>, você está fora de posição a mão toda. Se fizer c-bet com tudo e desistir no turn, o big paga leve e toma o pote depois. O remédio é dar check também com mãos que aguentam aposta.</p><p><b>No big</b>, você tem posição e preço bom. Se largar demais, qualquer aposta do small dá lucro automático. Contra 1/3 do pote, o blefe puro dele só precisa de 25% de fold.</p>
<h2>Explorar o adversário</h2><table><tr><th>O que ele faz</th><th>O que você muda</th></tr><tr><td>Larga demais</td><td>Blefa mais e segue no turn</td></tr><tr><td>Paga demais</td><td>Blefa menos, valor maior</td></tr><tr><td>Faz c-bet demais e desiste</td><td>Paga leve, ataca o turn</td></tr><tr><td>Só aposta com mão forte</td><td>Respeita a aposta, ataca o check</td></tr></table><p>Nos episódios 3 e 4, e em parte do 5, o erro do adversário foi travado dentro do solver. A resposta é a melhor contra aquele erro, não a do equilíbrio.</p>{COMO}{FONTE%""}''',eps([
     ("bw-1","No small, sem ser explorado","Você abre 3 bb, o big paga. Quando apostar, quando frear e quando pagar fora de posição."),
     ("bw-2","No big, sem ser explorado","Defender em posição contra o small e puxar a iniciativa com 3-bet."),
     ("bw-3","Explorar no small","O big larga demais ou paga demais. Mude a sua estratégia contra cada um."),
     ("bw-4","Explorar no big","O small aposta demais e desiste, ou só aposta com mão forte. Tome o pote dele."),
     ("bw-5","Pote de 3-bet entre os blinds","Pote grande, pouco stack atrás: contra quem erra e contra quem joga bem.")]),"Os 5 episódios")
    tb=json.load(open("partes.json")) if os.path.exists("partes.json") else None
    tab="".join(f'<h3>{t["nome"]}</h3><table><tr><th>Mão</th><th>Parte do pote</th></tr>'+"".join(f"<tr><td>{a}</td><td>{b}%</td></tr>" for a,b in t["l"])+"</table>" for t in tb) if tb else ""
    pag("treino-3bet.html","Treino de 3-bet","500 mãos de pote de 3-bet, mão inteira: metade em fichas, metade em ICM.","",M,"3bet",f'''<h1>Treino de 3-bet <span>500 mãos, do flop ao river</span></h1><p>Você deu 3-bet e ele pagou. Agora é jogar a mão inteira, inclusive quando o flop não ajuda.</p>
<h2>O que faz uma 3-bet ser boa</h2><p><b>1. O fold paga a conta.</b> O BTN abre 2,3 e o pote já tem 4,8 bb, com blinds e ante. O small, que já pôs 0,5, arrisca mais 9,5 numa 3-bet para 10. Sem contar o flop, precisa de 9,5 ÷ (9,5 + 4,8) = 66% de fold.</p><p><b>2. Quando ele paga, a mão precisa recuperar o pote.</b> É aqui que a 3-bet boa se separa da ruim. Quanto mais do pote a sua mão recupera depois do flop, menos fold você precisa.</p><p><b>3. Bloqueador ajuda antes, jogabilidade ajuda depois.</b> Um ás na mão tira combos de AA e AK dele. Ser do mesmo naipe faz flush draw e deixa você seguir apostando.</p>{("<h2>Quanto do pote cada mão recupera</h2><p>Média de 24 flops calculados por cenário, em fichas, quando ele paga a 3-bet. A linha é 43%: são os 9,5 bb do small divididos pelo pote de 22. No BTN, 7 ÷ 16,5 = 42%.</p><p><b>Acima da linha</b>, a 3-bet lucra mesmo quando ele paga. <b>Abaixo</b>, precisa de fold. A5s no small recupera só 32% do pote: perde 2,5 bb quando ele paga, então precisa que ele largue 34% das vezes. A conta não inclui a 4-bet dele.</p>"+tab) if tab else ""}
<h2>Em fichas e em ICM</h2><p>Em fichas, 1 bb perdido vale o mesmo que 1 bb ganho. Perto do dinheiro e na mesa final, não: perder tudo dói mais do que dobrar ajuda. Por isso o mesmo all-in pede mais equidade no ICM.</p><p>Nas mãos de ICM, o EV aparece em <b>bb de ICM</b>: é o valor em prêmio, convertido em blinds. Os stacks e os prêmios de cada mesa ficam na tela.</p>{COMO}{FONTE%" No ICM, o solver foi adaptado por nós para pagar em valor de prêmio (modelo Malmuth-Harville)."}''',eps([
     ("3bet-1","Dos blinds, em fichas","Small e big contra CO e BTN. Você deu 3-bet e joga fora de posição."),
     ("3bet-2","Em posição, em fichas","CO e BTN contra quem abriu antes, em torneio e em cash de 100 bb."),
     ("3bet-3","Dos blinds, em ICM","Mesa final. Fora de posição, com prêmio em jogo."),
     ("3bet-4","Em posição, em ICM","Bolha e mesa final. Quando pressionar e quando segurar o pote."),
     ("3bet-5","Grupo 2 que errou o flop","AK de naipes diferentes, AQs, AJs, KQs e TT em flop ruim. Metade em fichas, metade em ICM.")]),"Os 5 blocos de 100 mãos")
    pag("treino-defesa-blinds.html","Treino Defesa do Big Blind","100 mãos inteiras defendendo o big blind, calculadas em solver.","",L,"def",f'''<h1>Defesa do big blind <span>100 mãos inteiras</span></h1><p>Você pagou no big com preço bom. Só que preço bom não ganha pote: o que ganha é saber quando dar check-raise, quando seguir no turn e quando blefar o river.</p>
<h2>A conta de pagar</h2><p>Ele abre 2,2 bb com ante. Você põe mais 1,2 para disputar 4,7: precisa de 1,2 ÷ (4,7 + 1,2) = 20% de equidade. Por isso o seu range é largo, e por isso você vai errar muitos flops.</p><h2>Como tomar o pote de volta</h2><p>O check-raise funciona melhor em flop baixo e conectado, que acerta mais o seu range que o dele. Em flop de carta alta e seco, ele tem as mãos fortes: pague com o que tem equidade e escolha poucos blefes, de preferência com draw.</p>{COMO}{FONTE%""}''',eps([("def-1","Defendendo o big","Contra BTN, CO e LJ, em torneio e em cash de 100 bb. Só entram mãos em que você toma a iniciativa em algum momento.")]),"O treino")
