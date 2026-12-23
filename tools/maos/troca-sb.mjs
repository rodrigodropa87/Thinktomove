// Troca as mãos em que o small blind abria pequeno demais para a pilha e as listadas em IDS=arquivo.json (as que usavam faixas antigas e ficavam sem o quadro de mãos). FORA=id,id não mexe. Mesmo lugar da lista, formato, nível e data; os arquivos antigos ficam, para as correções já feitas abrirem.
import fs from "fs";
globalThis.window??=globalThis;(0,eval)(fs.readFileSync(new URL("../../combos.js",import.meta.url),"utf8"));
import { geraProva, FMT, TIT, COM, junta, cls } from "../../maos/formatos-nucleo.js";
const R=new URL("../../maos/",import.meta.url).pathname,L=JSON.parse(fs.readFileSync(R+"lista.json")),tit=new Set(L.map(x=>x.titulo));const IDS=new Set(process.env.IDS?JSON.parse(fs.readFileSync(process.env.IDS)):[]),FORA=(process.env.FORA||"").split(",");let ok=0;
L.forEach((x,i)=>{if(!/^(qz|fx)-/.test(x.id)||/^(completa|preflop|hu|omaha|spin|blind)/.test(x.fmt||""))return;const v=JSON.parse(fs.readFileSync(R+x.id+".json")),o=v.acoes.find(a=>a.a==="raise"),S=v.stacks["*"];const velha=IDS.has(x.id);if(FORA.includes(x.id)||(!velha&&(o?.p!=="SB"||o.to>=3||S<40)))return;
 const F=x.fmt?{...FMT[x.fmt]}:{nome:v.ante?"Torneio":"Cash game",n:[6,9]};Object.assign(F,{S:[S],cash:!v.ante,n:[v.jogadores],...(velha?{}:{par:["SB","BB"]}),pre:null,op:undefined});const N=x.nivel;let h;
 for(let z=0;z<400&&!h;z++)try{h=geraProva(N==="Médio"?2:0,N==="Difícil"?2:0,N==="Avançado"?1:0,F).find(m=>m.nivel===N&&m.rua===x.rua&&(velha||m.acoes.find(a=>a.a==="raise").to>=3)&&(m.perguntas||[m]).every((q,k)=>{const y={...m,id:"fx-1",perguntas:m.perguntas?.map(q=>({...q,pergunta:junta(q)})),pergunta:m.perguntas?m.pergunta:junta(m)};return miniHTML(y,k,false)}))}catch{}
 if(!h)return console.log("sem troca",x.titulo);let t=(x.fmt?`${F.nome}, ${S} bb: `:"")+`${cls(h.cartas)} no ${h.hero} contra ${h.rival}${x.fmt?", ":": "}${TIT[h.tipo]}`;if(tit.has(t))t+=` (${S} bb, ${h.id.slice(4,7)})`;tit.add(t);
 const{tipo,rival,detalhe,...d}=h,id=x.id.slice(0,3)+h.id.slice(4),m={...d,id,...(x.fmt?{fmt:x.fmt}:{}),titulo:t,data:x.data,mesa:h.mesa+` · Nível ${N.toLowerCase()}`};
 if(h.perguntas)m.perguntas=h.perguntas.map(({detalhe:_,...q},k)=>({...q,pergunta:junta(h.perguntas[k]),comentario:COM[tipo]}));else{m.pergunta=junta(h);m.comentario=COM[tipo]}
 fs.writeFileSync(R+id+".json",JSON.stringify(m,null,1));L[i]={...x,id,titulo:t,pergunta:m.perguntas?m.pergunta:m.pergunta.split("\n").slice(0,2).join(" ")};ok++;});
fs.writeFileSync(R+"lista.json","["+L.map(x=>"\n "+JSON.stringify(x)).join(",")+"\n]\n");console.log("trocadas",ok);
