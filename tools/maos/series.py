# Gera maos/series.js: nome e cartas de cada episódio (prova de 5 mãos), pela 1ª mão dele. Rodar quando entrar prova nova.
import json,re,os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../maos/')
L=[m for m in json.load(open(R+'lista.json')) if not(re.match(r'(g\d|curso-)',m['id']) or m['nivel']=='Fácil' or m.get('oculta') or m.get('fmt'))]
T={'M':'''Os ases pedem valor|O projeto não veio|O preço da aposta|Aposta pequena, dúvida grande|Quatro no mesmo pote|A sequência chegou|Pagar ou largar|O dilema do valete|Quanto vale o valor|Rei e dama com projeto|Dois pela frente|Sem ajuda no river|Guerra dos blinds|A trinca escondida|Rei e ás do mesmo naipe|Valete e nove no cutoff|O ás que ficou sozinho|O par que todo mundo joga mal''',
'D':'''Par baixo no river|Overbet no flop|O líder na bolha|Quatro cartas para a sequência|Você apostou e levou aumento|Tudo de espadas|Contra dois|Sete e seis com projeto|Dama e valete contra dois|Dez e oito contra dois|Conectores em ação|Ás pequeno, problema grande|O par que quer valor|Full house em silêncio|O squeeze foi pago|Dez e valete|O river não ajudou|O tamanho certo do 3-bet''',
'A':'''Dois all-ins na sua frente|O blefe que mudou o poker|O sexto bracelete|O flush não veio|Três decisões com projeto|Três decisões com mão forte|Do flop ao river|Oito e sete até o river|Seis pessoas, cinco vagas'''}
N={'M':'Médio','D':'Difícil','A':'Avançado'};O={}
for k,t in T.items():
    X=[m for m in L if m['nivel']==N[k]];t=t.split('|');q=len(X)//5
    print(k,q,len(t))
    for p in range(q):
        i=X[p*5]['id'];h=json.load(open(R+i+'.json'));O[i]=[t[p] if p<len(t) else '',[c.replace('T','10') for c in (h.get('cartas') or [])[:2]]]
open(R+'series.js','w').write('/* Episódios das séries: 1ª mão da prova -> [nome, cartas]. Gerado por tools/maos/series.py */\nwindow.EPIS='+json.dumps(O,ensure_ascii=False,separators=(',',':'))+';\n')
