/* Teste fechado da Elite Pirata 2027: só a equipe e os e-mails da tabela pirata_testadores entram.
   Para abrir a todos de novo: tire a linha <script src="/pirata2027/trava.js"> das páginas. */
(()=>{
const U="https://yvffwarzvxiniwtbqkiv.supabase.co",K="sb_publishable_Nr2TZLkMElYFxNMkW_9pWw_li_PrHxx",LIB="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js";
const R=document.documentElement,st=document.createElement("style");
st.textContent=`html.trava body{visibility:hidden!important;overflow:hidden!important}html.trava{background:#0f1a22}#trava{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;padding:24px;background:#0f1a22;color:#f3ead6;font:18px/1.5 system-ui,sans-serif;text-align:center;overflow:auto}#trava div{max-width:460px}#trava h1{font:700 32px/1.15 Georgia,serif;color:#f0be55;margin:0 0 12px}#trava p{margin:0 0 18px;overflow-wrap:anywhere}#trava a,#trava button{display:inline-block;min-height:48px;padding:11px 20px;margin:4px;border-radius:10px;border:2px solid #f0be55;background:#f0be55;color:#1d1503;font:700 17px system-ui,sans-serif;text-decoration:none;cursor:pointer}#trava .g{background:none;color:#f3ead6}#trava :focus-visible{outline:3px solid #fff;outline-offset:3px}`;
document.head.append(st);R.classList.add("trava");
const T=document.createElement("div");T.id="trava";T.setAttribute("role","main");R.append(T);
const tela=(t,x,bs=[])=>{T.replaceChildren();const d=document.createElement("div"),h=document.createElement("h1"),p=document.createElement("p");h.textContent=t;p.textContent=x;p.setAttribute("role","status");d.append(h,p);for(const[n,f,g]of bs){const b=document.createElement(typeof f==="string"?"a":"button");b.textContent=n;if(g)b.className="g";if(typeof f==="string")b.href=f;else b.onclick=f;d.append(b)}T.append(d)};
const casa=["Voltar ao site","/#pirata",1];
tela("Elite Pirata 2027","Conferindo o seu acesso…");
const lib=()=>window.supabase?.createClient?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement("script");s.src=LIB;s.onload=ok;s.onerror=no;document.head.append(s)});
const entra=()=>{try{localStorage.setItem("tm_volta",JSON.stringify([location.pathname+location.hash,Date.now()]))}catch{}location.href="/#conta"};
(async()=>{try{
 await lib();const sb=window.supabase.createClient(U,K);
 const{data:{session}}=await sb.auth.getSession();
 if(!session)return tela("Teste fechado","A temporada 2027 está aberta só para a equipe e para os convidados do teste. Se você foi convidado, entre com o e-mail que passou para a equipe.",[["Entrar na minha conta",entra],casa]);
 const{data,error}=await sb.rpc("pirata_pode_testar");if(error)throw error;
 if(data===true){T.remove();R.classList.remove("trava");return}
 tela("Teste fechado",`A conta ${session.user.email} ainda não está na lista de convidados. Se você foi convidado, avise a equipe com qual e-mail entrou.`,[casa]);
}catch{tela("Não deu para conferir","Veja a sua internet e tente de novo.",[["Tentar de novo",()=>location.reload()],casa])}})();
})();
