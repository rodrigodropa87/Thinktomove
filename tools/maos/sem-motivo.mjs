// Tira o motivo das opções ("Foldar: porque...") e deixa uma opção por ação. O motivo certo continua na explicação.
import fs from "fs";const R=new URL("../../maos/",import.meta.url).pathname;let n=0,ex=[];const rest={};
const acao=t=>{const m=/^(Pagar|Foldar|Largar|All-in|Ir all-in|Dar check|Check|Apostar|Aumentar|Call|Fold)\b([^:]*?)(?::| porque|, porque|, pois)\s*(.+)$/i.exec(t);return m?(m[1]+m[2]).trim():null};
for(const f of fs.readdirSync(R).filter(f=>f.endsWith(".json")&&f!=="lista.json")){const p=R+f,h=JSON.parse(fs.readFileSync(p));if(!h||!Array.isArray(h.acoes))continue;let mudou=0;
 for(const q of h.perguntas||[h]){const O=q.opcoes||[];if(O.length<3)continue;const A=O.map(o=>acao(o[0])||o[0].replace(/^Foldar .*/,"Foldar").replace(/^Pagar (só porque|, ?)?.*/,(x)=>/porque|, /.test(x)?"Pagar":x));const comMotivo=O.filter(o=>acao(o[0])).length;const dist=[...new Set(A)];if(comMotivo<2||dist.length<2||dist.length===O.length&&comMotivo<O.length)continue;
  if(dist.length>3){rest[h.id]=A;continue}
  const best=O.reduce((a,b)=>b[1]>a[1]?b:a),ab=A[O.indexOf(best)];
  q.opcoes=dist.map(a=>{const I=O.filter((_,i)=>A[i]===a).sort((x,y)=>y[1]-x[1])[0];return a===ab?[a,10,I[2]]:[a,0,I[2].replace(/^(Parece técnic[oa], mas a|Parece técnico, mas a) conta/,"A conta").replace(/^(Esse raciocínio não [^.]*?\.|Não é isso que decide\.|Esse raciocínio não ajuda: ?)\s*/,"").replace(/^o certo/,"O certo")]});mudou=1;}
 if(mudou){fs.writeFileSync(p,JSON.stringify(h,null,1));n++;if(ex.length<3&&!/^g/.test(h.id))ex.push(h.id)}}
console.log("limpas",n,"a olhar",Object.keys(rest).length,rest);for(const i of ex){const h=JSON.parse(fs.readFileSync(R+i+".json"));console.log(i,(h.perguntas||[h])[0].opcoes)}
