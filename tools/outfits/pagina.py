import json,re,shutil
from titulos import G
D='/home/claude/repo/site/pirata2027/'
shutil.copy('src.js',D+'fonte/provador.src.js'); shutil.copy('provador.js',D+'provador.js')
h=open(D+'provador.html').read(); N=json.load(open('nomes.json'))
ant=json.loads(re.search(r'GS=(\[\[.*?\]\]),\$=',h,re.S).group(1)) if 'THS=' in h else json.load(open('ant.json')); json.dump(ant,open('ant.json','w'),ensure_ascii=False)
gs=[]
for i,g in enumerate(G):
    pc=ant[i][3] if i<4 else [N[i-4][k] for k in 'ch cs rp ma ca bt cl pt'.split()]
    gs.append([g['n'],f"{g['d']}{', Caverna dos Dragões' if i<3 else ''}. {g['j']} jogadores. Capitão: {g['cap']}. Bolha: {g['bol']}.",g['b'],pc,g['s'],g['c']])
def r(a,b,rx=False):
    global h
    n=len(re.findall(a,h,re.S)) if rx else h.count(a); assert n==1,(a[:70],n)
    h=re.sub(a,lambda m:b,h,flags=re.S) if rx else h.replace(a,b)
if 'THS=' in h:
    r(r'const THS=.*?\},GS=\[\[.*?\]\],\$=','const GS='+json.dumps(gs,ensure_ascii=False,separators=(',',':'))+',$=',True)
    r('<div class="lin" role="group" aria-label="Guerra" id="gs" style="margin:0 0 14px"></div>','<div class="nav"><button id="ant" aria-label="Guerra anterior">←</button><label class="vh" for="gs">Escolha a Guerra</label><select id="gs"></select><button id="prox" aria-label="Próxima Guerra">→</button></div>')
    r('<img alt="" id="t-${k}">','<span class="ft" id="t-${k}"></span>')
    r('$("gs").innerHTML=GS.map((g,i)=>`<button id="g-${i}">${g[0]}</button>`).join("");','$("gs").innerHTML=GS.map((g,i)=>`<option value="${i}">${g[5]} · ${g[0]}</option>`).join("");const vai=i=>{G=(i+GS.length)%GS.length;so=null;rosto=0;ang=.35;diz("Arraste para girar.");try{history.replaceState(null,"","#"+GS[G][4])}catch{}pinta()};$("gs").onchange=e=>vai(+e.target.value);addEventListener("hashchange",()=>{const i=GS.findIndex(g=>"#"+g[4]===location.hash);if(i>=0&&i!==G)vai(i)});')
    r('for(const g in GS)$("g-"+g).setAttribute("aria-pressed",+g===G);','$("gs").value=G;')
    r('$("t-"+k).src=THS[G][corte][k];','$("t-"+k).style.cssText=`background-image:url(/pirata2027/pecas/${GS[G][4]}.webp?v=1);background-position:${L.findIndex(x=>x[0]===k)/7*100}% ${corte==="f"?100:0}%`;')
    r('else if(i[0]==="g"){G=+i[2];so=null;rosto=0;ang=.35;diz("Arraste para girar.");try{history.replaceState(null,"","#"+GS[G][4])}catch{}}','else if(i==="ant"||i==="prox")return vai(G+(i==="ant"?-1:1));')
    h=h.replace('#pc li.off img','#pc li.off .ft').replace('#pc img{','#pc .ft{display:block;background-size:800% 200%;background-repeat:no-repeat;').replace('#pc img{width:76px;height:76px}','#pc .ft{width:76px;height:76px}')
    r('.vo{display:inline-block','.nav{display:grid;grid-template-columns:48px minmax(0,1fr) 48px;gap:8px;max-width:560px;margin:0 0 14px}.nav button{padding:0;font-size:20px}select{font:600 16px Inter,system-ui,sans-serif;min-height:48px;padding:8px 12px;border-radius:10px;border:1px solid var(--ln);background:var(--pn);color:var(--ink);width:100%;text-overflow:ellipsis}.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}\n.vo{display:inline-block')
    r('provador.js?v=4','provador.js?v=5')
open(D+'provador.html','w').write(h); print(len(h), h.count('#pc img'))
t=open(D+'temporada.html').read(); i=t.index('<h2>Coleção de Guerras</h2>'); a=t.index('<div style="display:grid',i); e=t.index('</section>',i)
print('FIM:',t[e-400:e][-260:])
def card(x,big): return f'<a class="cg" href="/pirata2027/provador.html#{x["s"]}"><img src="/pirata2027/capas/{x["s"]}.webp?v=1" width="800" height="496" loading="lazy" alt="Outfit da Guerra {x["n"]}, nos cortes masculino e feminino"><b>{x["n"]}</b><span>{x["d"] if big else x["c"]}, Capitão {x["cap"]}</span></a>'
R=G[::-1]
nv='<style>.cgs{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:20px}.cgs.mi{grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:16px 12px;margin-top:18px}.cg{color:inherit;text-decoration:none;min-width:0}.cg img{display:block;width:100%;height:auto;border-radius:12px}.cg b{display:block;margin-top:8px;font-size:20px;line-height:1.2}.cg span{display:block;margin-top:2px;overflow-wrap:anywhere}.mi .cg b{font-size:16px}.mi .cg span{font-size:14px}.cgd{margin-top:22px}.cgd summary{cursor:pointer;font-weight:700;min-height:48px;padding:12px 0;font-size:18px}</style><div class="cgs">'+''.join(card(x,1) for x in R[:3])+'</div><details class="cgd"><summary>Ver as outras 40 Guerras</summary><div class="cgs mi">'+''.join(card(x,0) for x in R[3:])+'</div></details>'
# fim da grade: casar divs
k=a;dep=0
for m in re.finditer(r'<div\b|</div>',t[a:]):
    dep+=1 if m.group()!='</div>' else -1
    if dep==0: k=a+m.end(); break
if '/capas/' not in t: t=t[:a]+nv+t[k:]; open(D+'temporada.html','w').write(t)
