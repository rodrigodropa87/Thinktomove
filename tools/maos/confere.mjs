// Trava do pré-flop: rodar antes de publicar mãos. Falha se alguma mão sair da faixa da posição.
import fs from "fs";
import { faixa, TRES, HEROI3 } from "../../supabase/functions/tm-prova-mod/gera.js";import { FMT } from "../../maos/formatos-nucleo.js";
const R=new URL("../../maos/",import.meta.url).pathname,RK="AKQJT98765432";
const cls=c=>{const[a,b]=c.map(x=>x.slice(0,-1).replace("10","T"));const o=RK.indexOf(a)<=RK.indexOf(b)?a+b:b+a;return a===b?a+a:o+(c[0].slice(-1)===c[1].slice(-1)?"s":"o")};
const L=JSON.parse(fs.readFileSync(R+"lista.json"));const out=[];let n=0,tri=0,ok=0;
L.forEach((m,ix)=>{if(!/^(qz|fx)-/.test(m.id))return;const d=JSON.parse(fs.readFileSync(R+m.id+".json"));if(d.cartas.length!==2||d.fmt?.startsWith("omaha"))return;
 const pre=[];for(const a of d.acoes){if(a.rua)break;pre.push(a)}const rs=pre.filter(a=>a.a==="raise");if(!rs.length||!d.acoes.some(a=>a.rua))return;n++;
 const k=cls(d.cartas),h=d.hero,F=FMT[m.fmt]?.faixa||faixa;let bad="";
 if(rs.length>1){tri++;if(!(rs[1].p===h?TRES:HEROI3).includes(k))bad="3bet";}
 else if(rs[0].p===h){const v=pre.find(a=>a.a==="call").p;if(!F(h,"abriu",v).includes(k))bad="abre";}
 else if((h==="SB"&&F===faixa)||!F(h,"pagou",rs[0].p).includes(k))bad="paga";
 if(bad&&!m.oculta)out.push([ix,m.id,m.fmt||"qz",k,h,"vs",rs[0].p===h?"-":rs[0].p,d.stacks["*"],bad,m.nivel,m.data,m.rua]);});
console.log(n,"potes 3bet",tri,"ruins",out.length);const c={};out.forEach(o=>{const q=o[8]+" "+o[10];c[q]=(c[q]||0)+1});console.log(c);
out.forEach(o=>console.log(o.join(" ")));if(out.length)process.exit(1);
