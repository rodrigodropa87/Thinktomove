/* Caderno de erros: guarda neste aparelho as mãos que a pessoa errou nas provas. Uso: tmErros.lista(), tmErros.salva(...), e <div data-erros> mostra o convite para rever. */
(()=>{
 const K="tm_erros5",F="tm_feitas2",le=k=>{try{const v=JSON.parse(localStorage.getItem(k)||"{}");return v&&typeof v==="object"?v:{};}catch{return{};}},gr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true;}catch{return false;}};
 const idOk=id=>/^[\w-]+$/.test(id);
 window.tmErros={
  lista(){return Object.entries(le(K)).filter(([id,e])=>idOk(id)&&e&&Array.isArray(e.r)).map(([id,e])=>({id,...e})).sort((a,b)=>b.d-a.d);},
  /* maos: [{id,titulo,r:[respostas],errou}] — errou entra no caderno; acertou depois sai dele */
  salva(maos,prova){tmErros.conta?.(maos);const E=le(K);maos.forEach(m=>{if(!idOk(m.id))return;if(m.errou)E[m.id]={t:m.titulo,r:m.r,p:prova||E[m.id]?.p||"",d:Date.now(),n:(E[m.id]?.n||0)+1};else delete E[m.id];});
   const L=Object.entries(E).sort((a,b)=>b[1].d-a[1].d).slice(0,200);return gr(K,Object.fromEntries(L));},
  tira(id){const E=le(K);delete E[id];gr(K,E);},
  feita(url,pct){const f=le(F);f[url]=Math.max(pct,f[url]||0);gr(F,f);},feitas(){return le(F);},
  treino(ids){return"/maos/prova.html?treino="+ids.slice(0,10).map(encodeURIComponent).join(",");}};
 /* Pontos fracos: agrupa por assunto as mãos erradas que ainda estão no caderno */
 const TEMAS=[["pagar",/pagar ou largar/i,"Pagar demais, não saber largar"],["valor",/apostar por valor|valor fino|aposta pequena/i,"Ganhar pouco com mão boa"],["blefe",/não veio, e agora|blef/i,"Blefar na hora errada"],["projeto",/projeto/i,"Jogar quando falta uma carta"],["varios",/contra dois|4 jogadores/i,"Jogar contra dois ou mais"],["curto",/all-in ou fold/i,"Jogar com poucas fichas"]];
 /* Placar por assunto: a = acertos, e = erros. Alimenta o diário de bordo. */
 const P="tm_placar";window.tmErros.conta=maos=>{const p=le(P);maos.forEach(m=>{const t=TEMAS.find(x=>x[1].test(m.titulo||""));if(!t)return;const q=p[t[0]]??={a:0,e:0};m.errou?q.e++:q.a++;});p._d=Date.now();gr(P,p);};
 window.tmErros.placar=()=>{const p=le(P);return TEMAS.filter(t=>p[t[0]]).map(t=>({k:t[0],nome:t[2],a:p[t[0]].a,e:p[t[0]].e,n:p[t[0]].a+p[t[0]].e}));};
 window.tmErros.fracos=()=>{const c={};tmErros.lista().forEach(e=>{const t=TEMAS.find(x=>x[1].test(e.t||""));if(t)(c[t[0]]??={k:t[0],nome:t[2],n:0}).n++;});return Object.values(c).sort((a,b)=>b.n-a.n).slice(0,3);};
 const fr=()=>document.querySelectorAll("[data-fracos]").forEach(el=>{const f=tmErros.fracos();if(el.dataset.ok===String(f.length))return;el.dataset.ok=String(f.length);const bt='<a href="/treino.html" style="display:inline-block;margin-top:10px;padding:13px 20px;border-radius:999px;background:#e6ff00;color:#120a00;font-weight:800;text-decoration:none">Quero o meu cronograma</a>';
  el.innerHTML=`<div style="margin:14px 0;padding:16px;border:2px solid #b48cff;border-radius:14px;background:rgba(176,38,255,.1);color:#fff"><b style="display:block;font-size:19px;margin-bottom:6px">${f.length?"Seus pontos fracos hoje":"Descubra os seus pontos fracos"}</b>${f.length?`<ul style="margin:0 0 8px;padding-left:20px">${f.map(x=>`<li>${x.nome}: ${x.n===1?"1 mão errada":x.n+" mãos erradas"}</li>`).join("")}</ul>`:""}<p style="margin:0">${f.length?"Quer":"Conte onde você mais erra. Quer"} um cronograma de estudo feito pelos professores da ThinktoMove? É grátis até 1º de fevereiro. Depois, R$ 100 por mês.</p>${bt}</div>`;});
 const conv=()=>document.querySelectorAll("[data-erros]").forEach(el=>{const n=tmErros.lista().length;if(!n)return;
  el.innerHTML=`<a href="/maos/erros.html" style="display:block;margin:14px 0;padding:14px;border:2px solid #ff8c9d;border-radius:14px;background:rgba(255,92,116,.1);color:#fff;text-decoration:none"><b style="display:block;font-size:17px">📕 Reveja ${n===1?"a mão que você errou":`as ${n} mãos que você errou`}</b><span style="font-size:14px;color:#ffc2cc">Assista ao vídeo com o porquê e refaça antes de jogar</span></a>`;});
 document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{conv();fr();}):(conv(),fr());if(document.querySelector("#app,main")&&location.pathname==="/")new MutationObserver(fr).observe(document.body,{childList:true,subtree:true});
})();
