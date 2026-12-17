/* Baralho de quatro cores no site todo: ♠ preto, ♥ vermelho, ♦ azul, ♣ verde */
(()=>{const COR={"♠":"#111","♥":"#d1132a","♦":"#1858d6","♣":"#0f8a3c"},CARTA=".card,.rc,.cd,.mini",RE=/(10|[2-9TJQKA])?([♠♥♦♣])/g,FORA="script,style,textarea,input,svg,canvas,title,[contenteditable],.nc";
const s=document.createElement("style");s.textContent='.nc{display:inline-block;background:#fff;border-radius:4px;padding:0 4px;margin:0 1px;font-weight:800;line-height:1.35;white-space:nowrap}';(document.head||document.documentElement).appendChild(s);
function texto(n){const p=n.parentElement;if(!p||!/[♠♥♦♣]/.test(n.data)||p.closest(FORA))return;
 const c=p.closest(CARTA);if(c&&c.textContent.trim().length<=4){const k=c.textContent.match(/[♠♥♦♣]/);c.style.setProperty("color",COR[k[0]],"important");return;}
 const f=document.createDocumentFragment();let i=0;n.data.replace(RE,(m,v,k,o)=>{f.append(n.data.slice(i,o));const e=document.createElement("span");e.className="nc";e.style.color=COR[k];e.textContent=m;f.append(e);i=o+m.length;return m;});f.append(n.data.slice(i));n.replaceWith(f);}
function pinta(r){if(r.nodeType===3)return texto(r);if(r.nodeType!==1||!/[♠♥♦♣]/.test(r.textContent))return;const w=document.createTreeWalker(r,4),L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(texto);}
const liga=()=>{pinta(document.body);new MutationObserver(M=>M.forEach(m=>m.type==="characterData"?texto(m.target):m.addedNodes.forEach(pinta))).observe(document.body,{childList:true,subtree:true,characterData:true});};
document.body?liga():document.addEventListener("DOMContentLoaded",liga);})();
