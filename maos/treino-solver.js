/* Treinos calculados no solver: mão inteira, uma pergunta por decisão. Errou, vê quanto custou e segue pela ação certa. */
(()=>{
const C=window.TREINO,T=document.getElementById("t"),$=i=>document.getElementById(i),K="tm_solver_"+C.id,TEMPO=120;
const le=()=>{try{return JSON.parse(localStorage.getItem(K)||"{}")||{}}catch{return{}}},gr=v=>{try{localStorage.setItem(K,JSON.stringify(v))}catch{}};
const br=x=>(Math.round(x*10)/10).toString().replace(".",","),NC={"♠":"s","♥":"h","♦":"d","♣":"c"};
const carta=(c,p="")=>`<span class="k ${NC[c.slice(-1)]} ${p}">${c.slice(0,-1)}<i>${c.slice(-1)}</i></span>`,vazia=`<span class="k v"></span>`;
let D={},maos=[],ep,parte,i,j,custo,certas,total,log,tm,fila;
const pega=async e=>D[e.arq]??=await fetch(`/maos/solver/${e.arq}.json?v=${C.v}`).then(r=>{if(!r.ok)throw 0;return r.json()});
function aula(){clearInterval(tm);const s=le();
 T.innerHTML=C.aula+`<h2 id="eps">${C.tit}</h2>`+C.eps.map((e,n)=>`<section class="ep"><h3>${n+1}. ${e.t}</h3><p>${e.d}</p><div class="pts">${Array.from({length:Math.ceil(e.n/20)},(_,p)=>{const r=s[e.arq+"."+p];return`<button class="btn ${r?"v":""}" data-e="${n}" data-p="${p}">${e.n>20?`Mãos ${p*20+1} a ${Math.min(e.n,p*20+20)}`:"Começar as "+e.n+" mãos"}${r?`<small>${r.c} de ${r.t} decisões certas</small>`:""}</button>`}).join("")}</div></section>`).join("")+(C.pe||"");
 T.querySelectorAll("[data-e]").forEach(b=>b.onclick=()=>abre(+b.dataset.e,+b.dataset.p));}
async function abre(e,p,so){ep=C.eps[e];parte=p;T.innerHTML=`<p role="status">Carregando as mãos…</p>`;
 try{const L=await pega(ep);maos=so||L.slice(p*20,p*20+20).map((m,n)=>({m,n:p*20+n+1}))}catch{T.innerHTML=`<p role="alert">Não deu para carregar as mãos. Veja a sua internet.</p><button class="btn" id="rt">Tentar de novo</button>`;$("rt").onclick=()=>abre(e,p,so);return}
 abre.e=e;abre.so=!!so;i=j=0;custo=certas=total=0;log=[];mostra();}
function mesa(m,q){const n=q?q.b:m.b.length;return`<div class="fe"><div class="as"><b>${m.vil}</b><span class="vs"></span><span class="vs"></span>${q&&q.f?`<span class="fi">aposta ${q.a.length?q.a[q.a.length-1].match(/[\d,]+$/)?.[0]||q.f:q.f}</span>`:""}</div>
<div class="bo">${m.b.slice(0,n).map(c=>carta(c)).join("")}${vazia.repeat(5-n)}</div><div class="po">Pote ${q?q.p:"final"}${q?" bb":""}</div>
<div class="as eu">${m.h.map(c=>carta(c,"g")).join("")}<span><b>${m.hero}, você</b>${q?`<small>${q.st} bb atrás</small>`:""}</span></div></div>`}
function mostra(){const{m,n}=maos[i],q=m.q[j];total++;
 const h=m.hi.filter(x=>["Flop","Turn","River"].indexOf(x[0])<["Flop","Turn","River"].indexOf(q.r)&&x[1]).map(x=>`<li><b>${x[0]}</b> ${x[1]}</li>`).join("")+(q.a.length?`<li><b>${q.r}</b> ${q.a.join(", ")}</li>`:"");
 T.innerHTML=`<div class="pg"><span>Mão ${i+1} de ${maos.length}</span><span id="re" role="timer"></span></div><div class="ln"><i style="width:${100*i/maos.length}%"></i></div>
<h2 tabindex="-1" id="ti" style="margin-top:0">${q.r}: ${m.h.join(" ")} no ${m.hero}</h2><p class="hi">${m.me}. ${m.pf}</p>${m.leak?`<p class="lk"><b>O que você sabe dele:</b> ${m.leak}</p>`:""}${m.icm?`<details class="ic"><summary>Stacks e prêmios</summary><p>${m.icm.map(x=>`${x[0]==="fora"?"outra mesa":x[0]} ${br(x[1])}`).join(" · ")} (bb)</p><p>Prêmios, em % do total: ${m.pay.join(" · ")}</p></details>`:""}
${mesa(m,q)}${h?`<ul class="hs">${h}</ul>`:""}<p class="pe">${q.f?`Ele apostou. Faltam ${q.f} bb para pagar. O que você faz?`:"É a sua vez. O que você faz?"}</p>
<div id="op">${q.o.map((o,x)=>`<button class="op" data-n="${x}">${o[0]}</button>`).join("")}</div><div id="fb" aria-live="polite"></div>`;
 let ja=0;const r=x=>{if(!ja){ja=1;responde(m,q,x)}};$("op").onclick=e=>{const b=e.target.closest(".op");if(b)r(+b.dataset.n)};
 const fim=Date.now()+TEMPO*1e3,tk=()=>{const s=Math.max(0,Math.ceil((fim-Date.now())/1e3)),el=$("re");if(!el)return clearInterval(tm);el.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;if(!s)r(-1)};clearInterval(tm);tm=setInterval(tk,500);tk();scrollTo(0,0);$("ti").focus({preventScroll:true});}
function porque(q){return`<div class="cx"><p style="margin-top:0"><b>${q.w}</b></p><p class="pl"><span class="gn">Você ganha de ${q.pl[0]}</span> <span class="pd">perde de ${q.pl[1]}</span>${q.pl[2]?` <span>empata com ${q.pl[2]}</span>`:""}</p><table><caption>Combos do range dele ${q.b<5?`agora, no ${q.r.toLowerCase()}`:"no river"}</caption><tr><th>Mãos dele</th><th>Ganha</th><th>Perde</th></tr>${q.g.map(g=>`<tr><td>${g[0]}</td><td>${g[1]||"–"}</td><td>${g[2]||"–"}</td></tr>`).join("")}</table></div>`}
function responde(m,q,n){clearInterval(tm);const o=q.o[n],ok=!!(o&&o[2]),mx=Math.max(...q.o.map(x=>x[1])),c=ok?0:o?o[1]:mx;if(ok)certas++;custo+=c;log.push({i,j,n,ok,c});const un=m.icm?"bb de ICM":"bb";
 document.querySelectorAll(".op").forEach(b=>{const x=+b.dataset.n,z=q.o[x];b.disabled=true;if(z[2])b.classList.add("ok");else if(x===n)b.classList.add("no");b.innerHTML=`${z[2]||x===n?`<em>${z[2]?x===n?"Sua resposta, certa":"Certa":"Sua resposta, errada"}</em>`:""}${z[0]}<span>${z[3]}</span>`});
 const ult=j+1>=m.q.length,h=n<0?"O tempo acabou":ok?"Certo":c<.5?"Erro pequeno":c<2?"Erro médio":"Erro caro";
 $("fb").innerHTML=`<h2>${h}</h2>${ok?"":`<p>${n<0?"":`Custou ${br(c)} ${un}. `}${ult?"":"A mão segue pela ação certa: veja como continuar."}</p>`}${porque(q)}${ult?`<div class="fm"><b>Fim da mão.</b> ${m.fim}</div>`:""}<button class="btn" id="nx">${ult?i+1<maos.length?"Próxima mão":"Ver o resultado":"Continuar a mão"}</button>`;
 $("nx").onclick=()=>{if(ult){j=0;i++;i<maos.length?mostra():fim()}else{j++;mostra()}};$("fb").scrollIntoView({block:"nearest"});}
function fim(){const s=le(),k=ep.arq+"."+parte;if(!abre.so){s[k]={c:certas,t:total};gr(s)}
 const er=[...new Set(log.filter(x=>!x.ok).map(x=>x.i))],caro=log.filter(x=>!x.ok).sort((a,b)=>b.c-a.c).slice(0,8),por={};log.forEach(x=>{const r=maos[x.i].m.q[x.j].r;(por[r]??=[0,0])[1]++;if(x.ok)por[r][0]++});const M=maos;
 T.innerHTML=`<h1 tabindex="-1" id="ti">Resultado <span>${ep.t}</span></h1><div class="nota">${certas} de ${total}</div><p>decisões certas em ${maos.length} mãos. Seus erros custaram ${br(custo)} bb no total, ${br(custo/maos.length)} por mão.</p><table><tr><th>Rua</th><th>Certas</th></tr>${["Flop","Turn","River"].filter(r=>por[r]).map(r=>[r,por[r]]).map(([r,v])=>`<tr><td>${r}</td><td>${v[0]} de ${v[1]}</td></tr>`).join("")}</table>
${er.length?`<button class="btn" id="er">Refazer as ${er.length} mãos que errei</button>`:""}<button class="btn v" id="au">Voltar para os episódios</button>${caro.length?`<h2>Seus erros mais caros</h2>`:""}${caro.map(x=>{const{m,n}=M[x.i],q=m.q[x.j],b=q.o.reduce((a,o)=>o[1]<a[1]?o:a);return`<details class="rv"><summary>−${br(x.c)} bb · ${q.r}, ${m.h.join(" ")} no ${m.hero}</summary><p class="hi">${m.pf}</p><p>Mesa: <b>${m.b.slice(0,q.b).join(" ")}</b>. Pote ${q.p} bb.${q.a.length?` ${q.a.join(", ")}.`:""}</p><p>Você: ${x.n<0?"sem resposta":q.o[x.n][0]}</p><p><b>Melhor: ${b[0]}.</b> ${b[3]}</p>${porque(q)}</details>`}).join("")}`;
 if(er.length)$("er").onclick=()=>{const e=abre.e;abre(e,parte,er.map(x=>M[x]))};$("au").onclick=()=>{aula();$("eps").scrollIntoView()};scrollTo(0,0);$("ti").focus({preventScroll:true});}
aula();
})();
