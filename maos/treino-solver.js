/* Cursos e treinos no modo drill: a mesa roda a mão inteira (pré-flop, flop, turn e river), para em cada decisão e corrige na hora. */
(()=>{
const C=window.TREINO,T=document.getElementById("t"),$=i=>document.getElementById(i),K="tm_drill2_"+C.id,RUAS=["Pré-flop","Flop","Turn","River"];
const le=()=>{try{return JSON.parse(localStorage.getItem(K)||"{}")||{}}catch{return{}}},gr=v=>{try{localStorage.setItem(K,JSON.stringify(v))}catch{}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let D={},ids=[],docs={},ans={},ep,nep,parte,i,fr,treino;
const busca=async u=>{const r=await fetch(u);if(!r.ok)throw 0;return r.json()};
function aula(){fr=null;const s=le();
 T.innerHTML=C.aula+`<h2 id="eps">${C.tit}</h2>`+C.eps.map((e,n)=>`<section class="ep"><h3>${n+1}. ${e.t}</h3><p>${e.d}</p><div class="pts">${Array.from({length:Math.ceil(e.n/20)},(_,p)=>{const r=s[e.arq+"."+p],nm=e.n>20?`Mãos ${p*20+1} a ${Math.min(e.n,p*20+20)}`:`Começar as ${e.n} mãos`;return`<button class="btn ${r&&r.f?"v":""}" data-e="${n}" data-p="${p}">${nm}${r?`<small>${r.f?`${r.p??Math.round(100*r.c/r.t)}% dos pontos`:`Continuar na mão ${r.i+1}`}</small>`:""}</button>`}).join("")}</div></section>`).join("");
 T.querySelectorAll("[data-e]").forEach(b=>b.onclick=()=>abre(+b.dataset.e,+b.dataset.p));}
async function abre(e,p,so){ep=C.eps[e];nep=e;parte=p;treino=!!so;T.innerHTML=`<p role="status">Carregando as mãos…</p>`;
 try{const L=D[ep.arq]??=await busca(`/maos/solver/${ep.arq}.json?v=${C.v}`);ids=so||L.slice(p*20,p*20+20);const X=await Promise.all(ids.map(x=>docs[x]||busca(`/maos/${x}.json?v=${C.v}`)));ids.forEach((x,k)=>docs[x]=X[k])}
 catch{T.innerHTML=`<p role="alert">Não deu para carregar as mãos. Veja a sua internet.</p><button class="btn" id="rt">Tentar de novo</button>`;$("rt").onclick=()=>abre(e,p,so);return}
 const s=le()[ep.arq+"."+p];ans={};i=0;if(!so&&s&&!s.f&&s.i<ids.length){i=s.i;ans=s.a||{}}mostra();}
function mostra(){const id=ids[i],m=docs[id],R=[...new Set(m.perguntas.map(q=>q.rua))];ans[id]=[];
 T.innerHTML=`<div class="pg"><span>Mão ${i+1} de ${ids.length}</span><button class="lk2" id="sair">Sair</button></div><div class="ln"><i style="width:${100*i/ids.length}%"></i></div><h2 tabindex="-1" id="ti" style="margin:0 0 6px">${esc(m.titulo)}</h2><ol class="ru">${R.map(r=>`<li data-r="${r}">${r}</li>`).join("")}</ol>
<iframe id="fr" src="/maos/mao.html?m=${encodeURIComponent(id)}&curso=1" title="A mão na mesa" scrolling="no"></iframe><p id="av" role="status">A mesa para em cada decisão sua. Responda, leia a correção e siga até o fim da mão.</p><button class="btn" id="nx" disabled>${i+1<ids.length?"Próxima mão":"Ver o resultado"}</button>`;
 fr=$("fr");$("sair").onclick=aula;$("nx").onclick=()=>{i++;if(!treino){const s=le();s[ep.arq+"."+parte]={i,a:ans};gr(s)}i<ids.length?mostra():fim()};scrollTo(0,0);$("ti").focus({preventScroll:true});}
addEventListener("message",e=>{if(!fr||e.source!==fr.contentWindow)return;const d=e.data||{},id=ids[i],m=docs[id];
 if(d.tm==="h")fr.style.height=Math.max(480,d.h+10)+"px";
 if(d.tm==="seg")T.querySelector(".ru").scrollIntoView({behavior:"smooth",block:"start"});
 if(d.tm==="resp"){if(ans[id][d.q]===undefined)ans[id][d.q]=d.i;const q=m.perguntas[d.q],pt=q.opcoes[d.i]?.[1]??0,li=T.querySelector(`[data-r="${q.rua}"]`),c=pt===10?"ok":pt>=6?"qs":"no",O=["ok","qs","no"];if(li&&O.indexOf(c)>=O.indexOf(li.className))li.className=c}
 if(d.tm==="fim"){$("nx").disabled=false;$("av").textContent=m.fim||"Fim da mão."}});
function fim(){fr=null;const L=[];ids.forEach(id=>docs[id].perguntas.forEach((q,k)=>{const a=(ans[id]||[])[k],o=q.opcoes[a];L.push({id,k,q,a,ok:!!o&&o[1]===10,ruim:!o||o[1]<6,pt:o?o[1]:0})}));
 const c=L.filter(x=>x.ok).length,pt=L.reduce((s,x)=>s+x.pt,0),er=[...new Set(L.filter(x=>x.ruim).map(x=>x.id))];
 if(!treino){const s=le();s[ep.arq+"."+parte]={f:1,c,t:L.length,p:Math.round(10*pt/L.length)};gr(s)}
 window.tmErros?.salva(ids.map(id=>({id,titulo:docs[id].titulo,r:docs[id].perguntas.map((_,k)=>(ans[id]||[])[k]??-1),errou:er.includes(id)})),ep.t);
 T.innerHTML=`<h1 tabindex="-1" id="ti">Resultado <span>${ep.t}</span></h1><div class="nota">${Math.round(10*pt/L.length)}%</div><p>dos pontos em ${ids.length} mãos: ${pt} de ${L.length*10}. Você acertou em cheio ${c} de ${L.length} perguntas.</p><table><tr><th>Rua</th><th>Pontos</th></tr>${RUAS.map(r=>[r,L.filter(x=>x.q.rua===r)]).filter(x=>x[1].length).map(([r,v])=>`<tr><td>${r}</td><td>${Math.round(10*v.reduce((s,x)=>s+x.pt,0)/v.length)}%</td></tr>`).join("")}</table>
${er.length?`<button class="btn" id="er">Refazer as ${er.length} mãos com erro</button>`:""}<button class="btn v" id="au">Voltar para os episódios</button>${er.length?"<h2>Onde você errou</h2>":""}${er.map(id=>{const m=docs[id];return`<details class="rv"><summary>${esc(m.titulo)}: ${L.filter(x=>x.id===id&&x.ruim).map(x=>x.q.rua).join(", ")}</summary>${L.filter(x=>x.id===id&&x.ruim).map(x=>{const b=x.q.opcoes.find(o=>o[1]===10);return`<h3 style="margin-top:14px">${x.q.rua}</h3><p>${esc(x.q.pergunta).split("\n").slice(0,-1).join("<br>")}</p><p>Você: ${x.q.opcoes[x.a]?esc(x.q.opcoes[x.a][0]):"sem resposta"}</p><p><b>${esc(b[0])}</b><br>${esc(b[2])}</p><p>${esc(x.q.comentario).replace(/\n/g,"<br>")}</p>`}).join("")}</details>`}).join("")}`;
 if(er.length)$("er").onclick=()=>abre(nep,parte,er);$("au").onclick=()=>{aula();$("eps").scrollIntoView()};scrollTo(0,0);$("ti").focus({preventScroll:true});}
aula();
})();
