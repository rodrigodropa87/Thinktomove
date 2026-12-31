import json
D=json.load(open('/home/claude/ob/dados.json'))
T='''1ª Tripulação|tripulacao|o Dragãozinho
1ª Temporada de Caça|caca|o Javalizinho
1ª Caça ao Tesouro|tesouro|o Macaquinho
Explorando o Mapa|mapa|a Tartaruguinha
2ª Temporada de Caça|caca-2|o Cervinho
2ª Caça ao Tesouro|tesouro-2|o Ratinho
2ª Explorando o Mapa|mapa-2|a Gaivotinha
2ª Tripulação|tripulacao-2|o Polvinho
Mar de Sangue|mar-de-sangue|o Tubarãozinho
1ª Invasão das Ladys|invasao-das-ladys|a Gatinha
Lua de Sangue|lua-de-sangue|o Morceguinho
Tempestade no Horizonte|tempestade|a Nuvenzinha
Chuva de Fogo|chuva-de-fogo|a Fênix
Ilha Perdida|ilha-perdida|o Caranguejinho
Rei do Deserto|rei-do-deserto|o Camelinho
Filhos da Floresta|filhos-da-floresta|a Raposinha
Discípulos do Vento|discipulos-do-vento|o Beija-Flor
Terra Sem Lei|terra-sem-lei|o Tatuzinho
O Farol dos Impossíveis|farol|o Vaga-Lume
Coração de Gelo|coracao-de-gelo|o Pinguim
Palácio do Amorim|palacio-do-amorim|o Pavãozinho
Ilha da Magia|ilha-da-magia|o Sapinho
Taberna do Caramelo|taberna-do-caramelo|o Caramelo
Ilha Dark|ilha-dark|o Fantasminha
O Mar dos Esquecidos|mar-dos-esquecidos|a Água-Viva
Noite Sem Lua|noite-sem-lua|o Gatinho Preto
Vale dos Dragões|vale-dos-dragoes|o Dragão Azul
Taberna 22 Nuts|taberna-22-nuts|o Esquilinho
Rota 27º|rota-27|o Caracol
Mapa do Destino|mapa-do-destino|o Corvinho
Além do Mapa|alem-do-mapa|o Marcianinho
Memorial Tournament Doug 0808|memorial-doug|a Pombinha
Mares Distantes|mares-distantes|o Golfinho
Terra à Vista|terra-a-vista|o Tucaninho
Inimigos do Fim|inimigos-do-fim|o Flaminguinho
Mares Distantes|mares-distantes-2|o Baiacuzinho
Templo do Samuray|templo-do-samuray|o Pandinha
Castelo de Cristal|castelo-de-cristal|o Unicórnio
Além do Horizonte|alem-do-horizonte|a Borboletinha
Amigos da VanVan|amigos-da-vanvan|o Ursinho
ThinkToMove|thinktomove|o Robozinho
Ilha do Céu|ilha-do-ceu|a Ovelhinha
Última Maré|ultima-mare|a Foquinha'''.split('\n'); assert len(T)==43==len(D)
M='janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro'.split()
G=[]
for d,t in zip(D,T):
    n,sl,b=t.split('|'); y,m,dd=map(int,d[0].split('-')); G.append(dict(n=n,s=sl,b=b,d=f'{dd} de {M[m-1]} de {y}',c=f'{dd:02d}/{m:02d}',j=d[2],cap=d[3],bol=d[4],o=d[1]))
