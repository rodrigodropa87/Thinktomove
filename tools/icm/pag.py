import json,re
t=open('/home/claude/thinktomove/tools/takedown.tpl.html').read()
def r(a,b,n=1):
    global t
    assert t.count(a)>=1,a[:80];t=t.replace(a,b)
r('Treino Personal Dropa: Bluff River · ThinktoMove','Treino Personal Dropa: Reta Final ICM · ThinktoMove')
r('Takedown: aprenda quantas vezes o adversário precisa largar para o seu blefe no river dar lucro. Uma aula curta e 20 exercícios.','Mesa final, você errou o flop e o adversário aposta com tudo. O que fazer? Uma aula curta e 20 exercícios com a conta do ICM.')
r('Quantas vezes ele precisa largar?','Errei o flop contra o agressor. E agora?');r('Treino de blefe no river: a conta explicada e 20 exercícios.','Treino de reta final com ICM: 20 mãos contra o jogador que aposta com tudo.')
for a,b in(('#160a02','#1c0410'),('#c24e00','#b3134f'),('#ff9f52','#ff8fb1'),('#ffc48f','#ffc2d4'),('#331400','#3d0519'),('#fff5e6','#fff3ea'),('255,159,82','255,143,177'),('rgba(51,20,0,.18)','rgba(61,5,25,.18)')):t=t.replace(a,b)
r('</style>','.st{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:6px;margin-top:12px}.st div{background:rgba(0,0,0,.25);border-radius:12px;padding:8px 10px;font-size:14px}.st b{display:block;font-size:19px}.st .eu{background:rgba(255,255,255,.2)}.vl{display:grid;gap:8px;margin-top:12px}.vl div{display:grid;grid-template-columns:1fr auto;font-weight:700}.vl i{grid-column:1/3;height:10px;border-radius:9px;background:#d9a3b4}.vl .m i{background:#0f7a4d}li{margin:10px 0}ul{padding-left:20px}</style>')
i=t.index('/* A conta em 100');j=t.index('function comeca')
aula='''function aula(){clearInterval(tm);T.innerHTML=`<h1>Treino Personal Dropa <span>Reta Final ICM</span></h1><p>Mesa final. Você errou o flop, e o adversário é o <b>agressor</b>: abre muito, aposta com o range inteiro e conta com o seu medo de cair. O que fazer?</p>
<h2>Por que a mesa final é diferente</h2><p>O <b>ICM</b> transforma fichas em prêmio. Dobrar as fichas não dobra o prêmio, mas perder todas acaba com o seu torneio. Por isso, cada ficha que você perde vale mais do que cada ficha que você ganha.</p>
<div class="cx"><p style="margin-top:0"><b>A mesma mão, duas contas.</b> QJ no big blind, board 8-5-2, quatro jogadores. Quantas vezes ele precisa largar?</p><table><tr><th>Jogada</th><th>Precisa largar</th></tr><tr><td>All-in de 24 bb, só em fichas</td><td>62%</td></tr><tr><td>All-in de 24 bb, com ICM</td><td>76%</td></tr><tr><td>O mesmo all-in, com um jogador de 4 bb na mesa</td><td>79%</td></tr><tr><td>Aumento para 6 bb, com ICM</td><td>47%</td></tr></table><p>Ele larga 77%. O aumento pequeno lucra com folga, e o all-in fica no limite.</p></div>
<h2>Como enfrentar o agressor</h2><ul><li><b>Quem aposta com tudo erra o flop quase sempre.</b> Em boards baixos e secos, ele tem par alto ou melhor em perto de 1 a cada 5 mãos.</li><li><b>Prefira apostar a pagar.</b> O call precisa de muito mais equidade na mesa final. A aposta ganha também quando ele larga.</li><li><b>Aumente pouco.</b> Se ele larga as mesmas mãos para 6 bb e para 24, arrisque 6.</li><li><b>Olhe o menor stack antes de agir.</b> Se alguém está para cair, largar vale mais e o seu all-in fica mais caro.</li><li><b>Se você tem mais fichas que ele, o ICM pesa menos em você.</b> Quem corre o risco de cair é ele.</li></ul>
<h2>Jogadas arriscadas, e quando fazer</h2><ul><li><b>Check-raise all-in com projeto grande.</b> Só quando você ganha perto de metade das vezes ao ser pago.</li><li><b>Voltar por cima do check-raise dele sem par.</b> Funciona em board baixo e desconectado, que ele ataca com tudo. Se ele não largar, você perde muito.</li><li><b>Pagar sem nada para tomar o pote no turn.</b> Só contra quem atira uma vez e desiste. Contra quem atira duas, é jogar ficha fora.</li><li><b>Quando não fazer:</b> board conectado, ou ele já mostrou que não larga par nenhum.</li></ul>
<h2>Antes de começar</h2><p>Nas respostas, o prêmio total da mesa é US$ 1.000, e cada jogada mostra quanto você fica valendo, em média. A conta usa o modelo ICM padrão e o jeito de jogar descrito em cada mão. Na mesa de verdade, confirme antes se ele larga mesmo.</p>
<p>São 20 exercícios, com 2 minutos para cada um.</p><button class="btn" id="go">Começar os 20 exercícios</button>`;$("go").onclick=()=>comeca(Q.map((_,k)=>k));}
'''
t=t[:i]+aula+t[j:]
i=t.index('<div class="me">${q.h.length');j=t.index('<p class="pe">${q.q}</p><div id="op">')
t=t[:i]+'''<div class="me"><small>Sua mão, no ${q.p}</small><div class="ca">${q.h.map(carta).join("")}</div><small>Mesa</small><div class="ca">${q.b.map(carta).join("")}</div><div class="po">Pote ${q.pot} bb</div><div class="st">${q.s.map((s,n)=>`<div class="${n?"":"eu"}">${s[0]}<b>${s[1]} bb</b></div>`).join("")}</div><small style="margin:12px 0 0">Fichas que cada um ainda tem. Prêmios: ${q.pr.map(x=>x+"%").join(" · ")}</small></div>
<h2>Range dele</h2><table><tr><th>Mãos</th><th>O que faz</th><th>Combos</th></tr>${q.g.map(g=>`<tr><td>${g[0]}</td><td>${g[1]}</td><td>${g[2]}</td></tr>`).join("")}</table>
'''+t[j:]
i=t.index('function porque(q)');j=t.index('function responde')
t=t[:i]+'''function porque(q){const m=Math.max(...q.v.map(x=>x[1])),n=Math.min(...q.v.map(x=>x[1])),p=Math.max(m-n,1);return`<div class="cx"><p style="margin-top:0"><b>${q.w}</b></p><p>Quanto você fica valendo, em média, de US$ 1.000:</p><div class="vl">${q.v.map(x=>`<div class="${x[1]===m?"m":""}"><span>${x[0]}</span><span>US$ ${x[1]}</span><i style="width:${15+85*(x[1]-n)/p}%"></i></div>`).join("")}</div></div>`;}
'''+t[j:]
r('Resultado <span>Bluff River</span>','Resultado <span>Reta Final ICM</span>')
t=t.replace('/*Q*/[]','/*Q*/'+json.dumps(json.load(open('q.json')),ensure_ascii=False,separators=(',',':')))
open('/home/claude/thinktomove/icm-agressor.html','w').write(t)
