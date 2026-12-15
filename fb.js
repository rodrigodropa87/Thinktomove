/* ThinktoMove: botão de sugestões e aviso de segurança, em todas as páginas */
(()=>{if(window.__tmfb)return;window.__tmfb=1;
const URL_SB="https://yvffwarzvxiniwtbqkiv.supabase.co",KEY="sb_publishable_Nr2TZLkMElYFxNMkW_9pWw_li_PrHxx";
const css=`.tmfb-b{position:fixed;right:0;top:46%;transform:translateY(-50%);z-index:9998;border:2px solid #fff3c4;border-right:0;border-radius:20px 0 0 20px;padding:24px 13px;writing-mode:vertical-rl;font:800 19px Inter,system-ui,sans-serif;color:#3a0b2a;background:linear-gradient(180deg,#ff9fd0,#ffc9b0 55%,#ffe58a);box-shadow:0 0 14px #ffb3c8,0 0 34px rgba(255,200,150,.6);cursor:pointer}
@media(max-width:640px){.tmfb-b{padding:18px 8px;font-size:17px}}
.tmfb-m{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.7);display:flex;align-items:flex-end;justify-content:center}
.tmfb-c{width:100%;max-width:460px;background:#0c0814;border:2px solid rgba(176,38,255,.6);border-radius:18px 18px 0 0;padding:18px;color:#fff;font:15px Inter,system-ui,sans-serif;display:grid;gap:10px;max-height:92vh;overflow:auto}
@media(min-width:600px){.tmfb-m{align-items:center}.tmfb-c{border-radius:18px}}
.tmfb-c h3{margin:0;font-size:19px}.tmfb-c p{margin:0;color:rgba(255,255,255,.75);font-size:14px;line-height:1.4}
.tmfb-t{display:flex;flex-wrap:wrap;gap:6px}.tmfb-t button{border:2px solid rgba(255,255,255,.3);background:none;color:#fff;border-radius:999px;padding:7px 11px;font:700 13px Inter,system-ui,sans-serif;cursor:pointer}.tmfb-t button.on{background:#fff;color:#111}
.tmfb-c textarea,.tmfb-c input{width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:2px solid rgba(176,38,255,.5);background:#05030a;color:#fff;font:16px Inter,system-ui,sans-serif}.tmfb-c textarea{min-height:96px}
.tmfb-r{display:flex;gap:8px;justify-content:flex-end}.tmfb-r button{border:0;border-radius:999px;padding:10px 16px;font:800 14px Inter,system-ui,sans-serif;cursor:pointer;color:#fff;background:linear-gradient(90deg,#b026ff,#c77dff)}.tmfb-r .x{background:none;border:2px solid rgba(255,255,255,.35)}
.tmfb-w{font-size:13px;background:rgba(250,204,21,.1);border:1px solid rgba(250,204,21,.5);border-radius:10px;padding:8px 10px;color:#fde68a}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const b=document.createElement("button");b.className="tmfb-b";b.type="button";b.textContent="💬 Sugestões";b.setAttribute("aria-label","Enviar sugestão, problema ou denúncia");document.body.appendChild(b);
const TIPOS=[["ideia","💡 Ideia"],["problema","🐞 Algo não funciona"],["elogio","💜 Elogio"],["golpe","🚨 Golpe ou perfil falso"]];
b.onclick=()=>{let tipo="ideia";const m=document.createElement("div");m.className="tmfb-m";
 m.innerHTML=`<div class="tmfb-c" role="dialog" aria-modal="true" aria-label="Sugestões"><h3>Fale com a equipe ThinktoMove</h3><p>A gente lê tudo. Conte o que pode ficar melhor, o que deu errado ou algo que você gostou.</p>
 <div class="tmfb-t">${TIPOS.map(([k,t])=>`<button type="button" data-k="${k}" class="${k===tipo?"on":""}">${t}</button>`).join("")}</div>
 <div class="tmfb-w" hidden>A ThinktoMove nunca pede senha, código de verificação, dados de cartão ou Pix por mensagem. Se alguém pediu em nosso nome, conte aqui quem foi e onde. <a href="/seguranca.html" style="color:#fde68a">Veja como se proteger</a>.</div>
 <textarea maxlength="2000" placeholder="Escreva aqui"></textarea><input maxlength="120" placeholder="Seu contato, se quiser resposta (opcional)">
 <p class="tmfb-s" aria-live="polite"></p><div class="tmfb-r"><button type="button" class="x">Fechar</button><button type="button" class="ok">Enviar</button></div></div>`;
 document.body.appendChild(m);const c=m.querySelector(".tmfb-c"),ta=c.querySelector("textarea"),inp=c.querySelector("input"),s=c.querySelector(".tmfb-s"),w=c.querySelector(".tmfb-w");ta.focus();
 const fechar=()=>m.remove();m.onclick=e=>{if(e.target===m)fechar();};c.querySelector(".x").onclick=fechar;document.addEventListener("keydown",function k(e){if(e.key==="Escape"){fechar();document.removeEventListener("keydown",k);}});
 c.querySelectorAll(".tmfb-t button").forEach(x=>x.onclick=()=>{tipo=x.dataset.k;c.querySelectorAll(".tmfb-t button").forEach(y=>y.classList.toggle("on",y===x));w.hidden=tipo!=="golpe";});
 c.querySelector(".ok").onclick=async e=>{const t=ta.value.trim();if(t.length<3){s.textContent="Escreva um pouquinho mais.";return;}
  if(localStorage.getItem("tmfb_t")&&Date.now()-+localStorage.getItem("tmfb_t")<30000){s.textContent="Aguarde alguns segundos para enviar de novo.";return;}
  e.target.disabled=true;s.textContent="Enviando…";
  let tok=KEY;try{const k=Object.keys(localStorage).find(x=>/^sb-.*-auth-token$/.test(x));const j=k&&JSON.parse(localStorage.getItem(k));if(j&&j.access_token&&j.expires_at*1000>Date.now())tok=j.access_token;}catch{}
  try{const r=await fetch(URL_SB+"/rest/v1/tm_feedback",{method:"POST",headers:{apikey:KEY,Authorization:"Bearer "+tok,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({tipo,texto:t,pagina:(location.pathname+location.hash).slice(0,200),contato:inp.value.trim()||null})});
   if(!r.ok)throw 0;localStorage.setItem("tmfb_t",Date.now());c.innerHTML=`<h3>Obrigado! 💜</h3><p>Recebemos a sua mensagem. ${tipo==="golpe"?"Vamos verificar e avisar a comunidade se for preciso. Não envie dinheiro nem códigos para ninguém que diga falar por nós.":"Ela ajuda a deixar a ThinktoMove melhor para todo mundo."}</p><div class="tmfb-r"><button type="button" class="x">Fechar</button></div>`;c.querySelector(".x").onclick=fechar;}
  catch{e.target.disabled=false;s.textContent="Não deu para enviar agora. Tente de novo em instantes.";}};};
})();
