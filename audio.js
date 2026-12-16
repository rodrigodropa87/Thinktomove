/* ThinktoMove: áudios gravados pela equipe ao lado de cada exemplo.
   Uso: <span data-audio="ranking-1"></span> em qualquer página. Quem visita vê ▶️ Ouvir quando existe áudio;
   admin logado vê também 🎙️ Gravar. Os áudios ficam no Storage do Supabase (bucket "audios"). */
(()=>{if(window.__tmAudio)return;window.__tmAudio=1;
const URL_SB="https://yvffwarzvxiniwtbqkiv.supabase.co",KEY="sb_publishable_Nr2TZLkMElYFxNMkW_9pWw_li_PrHxx",B="audios";
const css=`.tma{display:inline-flex;gap:6px;align-items:center;vertical-align:middle}.tma button{border:2px solid rgba(199,125,255,.7);background:rgba(176,38,255,.15);color:#fff;border-radius:999px;padding:6px 10px;font:800 12px Inter,system-ui,sans-serif;cursor:pointer;white-space:nowrap}.tma button.rec{background:#e11d48;border-color:#e11d48;animation:tmap 1s infinite}.tma .tms{font-size:11px;color:rgba(255,255,255,.65)}@keyframes tmap{50%{opacity:.6}}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
let sb=null,admin=false,existe=new Set(),tocando=null;
const pub=k=>`${URL_SB}/storage/v1/object/public/${B}/${encodeURIComponent(k)}.webm?v=`;
function carregarSb(){return window.supabase?Promise.resolve():new Promise(r=>{const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js";s.onload=r;s.onerror=r;document.head.appendChild(s);});}
async function init(){await carregarSb();if(!window.supabase){desenhar();return;}
 sb=window.__tmSb||supabase.createClient(URL_SB,KEY);window.__tmSb=sb;
 try{const{data}=await sb.storage.from(B).list("",{limit:1000});(data||[]).forEach(o=>existe.add(o.name.replace(/\.webm$/,"")));}catch{}
 try{const{data:{session}}=await sb.auth.getSession();if(session){const{data}=await sb.rpc("is_admin");admin=!!data;}}catch{}
 desenhar();}
let obs=null;function desenhar(){document.querySelectorAll("[data-audio]").forEach(el=>montar(el));if(!obs&&window.MutationObserver){obs=new MutationObserver(()=>document.querySelectorAll("[data-audio]:not(.tma)").forEach(el=>montar(el)));obs.observe(document.body,{childList:true,subtree:true});}}
function montar(el){const k=el.dataset.audio.replace(/[^a-z0-9-]/gi,"");el.classList.add("tma");
 let h="";if(existe.has(k))h+=`<button type="button" data-ouvir aria-label="Ouvir a explicação">▶️ Ouvir</button>`;
 if(admin)h+=`<button type="button" data-gravar aria-label="Gravar a explicação">🎙️ ${existe.has(k)?"Regravar":"Gravar"}</button><span class="tms"></span>`;
 el.innerHTML=h;
 const o=el.querySelector("[data-ouvir]");if(o)o.onclick=()=>{if(tocando){tocando.pause();if(tocando._k===k){tocando=null;o.textContent="▶️ Ouvir";return;}}
  document.querySelectorAll("[data-ouvir]").forEach(b=>b.textContent="▶️ Ouvir");const a=new Audio(pub(k)+(el._v||1));a._k=k;tocando=a;o.textContent="⏸️ Parar";a.onended=()=>{o.textContent="▶️ Ouvir";tocando=null;};a.play().catch(()=>{o.textContent="▶️ Ouvir";});};
 const g=el.querySelector("[data-gravar]");if(g)g.onclick=()=>gravar(el,k,g);}
let mr=null;
async function gravar(el,k,g){const s=el.querySelector(".tms");
 if(mr){mr.stop();return;}
 let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:true});}catch{s.textContent="Sem acesso ao microfone.";return;}
 const tipo=MediaRecorder.isTypeSupported("audio/webm")?"audio/webm":"";const ch=[];mr=new MediaRecorder(stream,tipo?{mimeType:tipo}:{});
 mr.ondataavailable=e=>e.data.size&&ch.push(e.data);
 mr.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());mr=null;g.classList.remove("rec");g.textContent="🎙️ Regravar";
  const blob=new Blob(ch,{type:"audio/webm"});if(blob.size<2000){s.textContent="Ficou curto demais. Tente de novo.";return;}
  s.textContent="Salvando…";const{error}=await sb.storage.from(B).upload(k+".webm",blob,{upsert:true,contentType:"audio/webm",cacheControl:"60"});
  if(error){s.textContent="Não salvou. Tente de novo.";return;}s.textContent="Salvo ✓";existe.add(k);el._v=Date.now();montar(el);el.querySelector(".tms")&&(el.querySelector(".tms").textContent="Salvo ✓");};
 mr.start();g.classList.add("rec");g.textContent="⏹️ Parar";s.textContent="Gravando… fale e toque em Parar.";}
window.tmAudioRedesenhar=desenhar;
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",init):init();
})();
