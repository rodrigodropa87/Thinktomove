import fs from "fs";const R="/home/claude/thinktomove/";
fs.copyFileSync(R+"supabase/functions/tm-prova-mod/gera.js","/tmp/gera.mjs");
const G=await import(R+"supabase/functions/tm-prova-mod/gera.js");const {FMT}=await import(R+"maos/formatos-nucleo.js");
const {faixa,PAGA3,TRES,POSG}=G;const L=JSON.parse(fs.readFileSync(R+"maos/lista.json"));
const cd=c=>c.replace("10","T").replace(/[♠♥♦♣]/,x=>({"♠":"s","♥":"h","♦":"d","♣":"c"}[x]));
const RK="AKQJT98765432",cls=c=>{const[a,b]=c.map(x=>cd(x));const[x,y]=RK.indexOf(a[0])<=RK.indexOf(b[0])?[a,b]:[b,a];return x[0]===y[0]?x[0]+y[0]:x[0]+y[0]+(x[1]===y[1]?"s":"o")};
const num=s=>parseFloat(s.replace(",","."));
const act=t=>{let m;if(/^Foldar|^Larg/.test(t))return["F",0];if(/^(Dar )?check/i.test(t))return["X",0];if(m=t.match(/^Aposta[^\d]*([\d,]+) ?bb/))return["B",num(m[1])];if(m=t.match(/^Apostar ([\d,]+) ?bb/))return["B",num(m[1])];if(m=t.match(/^Aumentar[^\d]*([\d,]+) ?bb/))return["R",num(m[1])];if(/^(Ir )?all-?in/i.test(t))return["A",0];if(/^Pagar/.test(t))return["C",0];return null};
const out=[],fora={};const no=(m,w)=>{(fora[w]??=[]).push(m.id)};
for(const x of L){if(/^(g\d|curso-)/.test(x.id)||x.nivel==="Fácil"||x.oculta)continue;const m=JSON.parse(fs.readFileSync(R+`maos/${x.id}.json`));
 if(m.cartas.length!==2){no(x,"omaha");continue}const A=m.acoes,i0=A.findIndex(a=>a.rua);if(i0<0){no(x,"pre-flop");continue}
 const pre=A.slice(0,i0),n=m.jogadores,h=m.hero,H=p=>p==="Hero"?h:p;const inv={SB:m.blinds[0],BB:m.blinds[1]},fold=new Set();let rs=[];
 for(const a of pre){const p=H(a.p);if(a.a==="fold")fold.add(p);if(a.a==="raise"){inv[p]=a.to;rs.push(p)}if(a.a==="call")inv[p]=Math.max(...Object.values(inv))}
 const live=[...new Set(pre.map(a=>H(a.p)))].filter(p=>!fold.has(p));if(live.length!==2||!live.includes(h)){no(x,"3+ jogadores no flop");continue}
 if(pre.some(a=>a.a==="allin")||rs.length>2||!rs.length){no(x,rs.length?"4-bet/all-in pre":"limp");continue}
 const V=live.find(p=>p!==h),F=FMT[m.fmt]?.faixa||faixa,S=Math.min(...live.map(p=>m.stacks[p]??m.stacks["*"])),ab=rs[0];
 if(!live.includes(ab)){no(x,"abridor foldou");continue}
 let rg;try{const pg=live.find(p=>p!==ab);const o=rs.length>1?{[ab]:PAGA3,[pg]:TRES}:{[ab]:F(ab,"abriu",pg),[pg]:F(pg,"pagou",ab)};if(rs.length>1&&rs[1]!==pg){no(x,"abridor foldou");continue}rg=o}catch(e){no(x,"faixa");continue}
 const k=cls(m.cartas);let hr=[...rg[h]];const foraFaixa=!hr.includes(k);if(foraFaixa)hr.push(k);
 const ordem=n===2?["BB","SB"]:POSG,oop=ordem.indexOf(V)<ordem.indexOf(h)?V:h;const ante=(m.ante||0),pot=Math.round(10*(Object.values(inv).reduce((a,b)=>a+b,0)+n*ante)),rest=Math.round(10*(S-ante-Math.max(...Object.values(inv))));
 const st=[[],[],[]].map(()=>({o:new Set(),i:new Set(),r:new Set(),a:0,L:{o:0,i:0,r:0}}));let r=-1,b=[],line=[],q=[],cur=0,ok=true,mx=0;
 const P=m.perguntas||[m];
 for(const a of A.slice(i0)){if(a.rua){r++;b.push(...a.cartas.map(cd));mx=0;if(r)line.push("T"+cd(a.cartas[0]));continue}
  const p=H(a.p),w=p===oop?"o":"i";if(a.a==="mostra")break;
  if(a.a==="pensa"){const Q=P[a.q??0];if(!Q?.opcoes||(m.perguntas&&a.q===undefined)){continue}
   const ops=Q.opcoes.map(o=>[act(o[0]),o[1],o[0]]);if(ops.some(o=>!o[0])||!/^(Flop|Turn|River|Mão)/.test(Q.rua||x.rua||"River")){q.push(null);continue}
   for(const[o]of ops){if(o[0]==="B")st[r][w].add(Math.round(10*o[1]));if(o[0]==="A")st[r].a=1;if(o[0]==="R")st[r].r.add(o[1]/Math.max(mx,.01))}
   line.push("?"+q.length);q.push(ops.map(o=>[o[0][0],Math.round(10*o[0][1]),o[1]]));continue}
  if(a.a==="fold")break;if(a.a==="check")line.push("X");else if(a.a==="call")line.push("C");
  else if(a.a==="bet"){st[r].L[w]=Math.round(10*a.to);st[r][w].add(Math.round(10*a.to));mx=a.to;line.push("B"+Math.round(10*a.to))}
  else if(a.a==="raise"){st[r].L.r=(a.to/mx).toFixed(2)+"x";st[r].r.add(a.to/mx);mx=a.to;line.push("R"+Math.round(10*a.to))}
  else if(a.a==="allin"){line.push("A");st[r].a=1;}else ok=false}
 while(line.length&&line.at(-1)[0]!=="?")line.pop();if(!ok||!line.length){no(x,"pergunta sem jogada");continue}
 const sz=(s,d)=>s.size?[...s].map(v=>v+"c").join(","):d;const rr=s=>[...new Set([...s].filter(v=>v>1.05).map(v=>v.toFixed(2)+"x"))].join(",");
 const g=st.map((s,i)=>[sz(s.o,i<=r?"":"60%"),sz(s.i,"60%"),(rr(s.r)||"3x")+(s.a?",a":""),s.a?1:0].join(";"));
 let pe=pot;const g1=st.map((s,i)=>{const d=Math.round(.6*pe),o=s.L.o||(i<=0?0:d),I=s.L.i||d,mm=s.L.i||s.L.o||d;const R=s.L.r||(2*mm)+"c1r";pe+=2*(s.L.i||s.L.o||0)||(i<r?0:pe);return[o?o+"c":"",I+"c",R+(s.a?",a":""),s.a].join(";")}).join("|");
 out.push([x.id,b.length,oop===h?0:1,[...rg[oop===h?h:V]].concat(oop===h&&foraFaixa?[k]:[]).join(","),[...(oop===h?rg[V]:hr)].join(","),b.slice(0,3).join(""),pot,rest,g.join("|"),m.cartas.map(cd).join(""),line.join(" "),JSON.stringify(q),x.nivel,k,g1].join("\t"))}
fs.writeFileSync("jobs.tsv",out.join("\n"));fs.writeFileSync("fora.json",JSON.stringify(fora));console.log(out.length,Object.fromEntries(Object.entries(fora).map(([k,v])=>[k,v.length])));console.log(out[0]);console.log(out[300])
