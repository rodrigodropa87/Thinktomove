/* Caderno de erros: guarda neste aparelho as mãos que a pessoa errou nas provas. Uso: tmErros.lista(), tmErros.salva(...), e <div data-erros> mostra o convite para rever. */
(()=>{
 const K="tm_erros5",F="tm_feitas",le=k=>{try{const v=JSON.parse(localStorage.getItem(k)||"{}");return v&&typeof v==="object"?v:{};}catch{return{};}},gr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true;}catch{return false;}};
 const idOk=id=>/^[\w-]+$/.test(id);
 window.tmErros={
  lista(){return Object.entries(le(K)).filter(([id,e])=>idOk(id)&&e&&Array.isArray(e.r)).map(([id,e])=>({id,...e})).sort((a,b)=>b.d-a.d);},
  /* maos: [{id,titulo,r:[respostas],errou}] — errou entra no caderno; acertou depois sai dele */
  salva(maos,prova){const E=le(K);maos.forEach(m=>{if(!idOk(m.id))return;if(m.errou)E[m.id]={t:m.titulo,r:m.r,p:prova||E[m.id]?.p||"",d:Date.now(),n:(E[m.id]?.n||0)+1};else delete E[m.id];});
   const L=Object.entries(E).sort((a,b)=>b[1].d-a[1].d).slice(0,200);return gr(K,Object.fromEntries(L));},
  tira(id){const E=le(K);delete E[id];gr(K,E);},
  feita(url,pct){const f=le(F);f[url]=Math.max(pct,f[url]||0);gr(F,f);},feitas(){return le(F);},
  treino(ids){return"/maos/prova.html?treino="+ids.slice(0,10).map(encodeURIComponent).join(",");}};
 const conv=()=>document.querySelectorAll("[data-erros]").forEach(el=>{const n=tmErros.lista().length;if(!n)return;
  el.innerHTML=`<a href="/maos/erros.html" style="display:block;margin:14px 0;padding:14px;border:2px solid #ff8c9d;border-radius:14px;background:rgba(255,92,116,.1);color:#fff;text-decoration:none"><b style="display:block;font-size:17px">📕 Reveja ${n===1?"a mão que você errou":`as ${n} mãos que você errou`}</b><span style="font-size:14px;color:#ffc2cc">Assista ao vídeo com o porquê e refaça antes de jogar</span></a>`;});
 document.readyState==="loading"?document.addEventListener("DOMContentLoaded",conv):conv();
})();
