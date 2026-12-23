/* Tabela de combos: as mãos que o adversário ainda pode ter em cada street, no estilo do Equilab.
   Uso: combosHTML(mao, indiceDaPergunta, fim). fim=false durante a prova: mostra a tabela sem contar vitórias nem o número de cada mão.
   As faixas e os grupos são os MESMOS de supabase/functions/tm-prova-mod/gera.js e maos/formatos-nucleo.js. Mudou lá, mude aqui. */
(()=>{
const RK = "23456789TJQKA", NP = "♠♥♦♣";
const reta = (m) => { for (let h = 12; h >= 4; h--) if ((m >> (h - 4) & 31) === 31) return h; return (m & 4111) === 4111 ? 3 : -1; };
function forca(c) {
  const n = new Array(13).fill(0), s = [0, 0, 0, 0], q = [0, 0, 0, 0]; let m = 0;
  for (const x of c) { const r = x >> 2; n[r]++; q[x & 3]++; s[x & 3] |= 1 << r; m |= 1 << r; }
  for (let i = 0; i < 4; i++) if (q[i] >= 5) { const h = reta(s[i]); if (h >= 0) return 8 * 2 ** 20 + h; let v = 5, k = 0; for (let r = 12; k < 5; r--) if (s[i] >> r & 1) { v = v * 16 + r; k++; } return v; }
  const g = { 1: [], 2: [], 3: [], 4: [] }; for (let r = 12; r >= 0; r--) if (n[r]) g[n[r]].push(r);
  const al = (fora, k) => { let v = 0, j = 0; for (let r = 12; r >= 0 && j < k; r--) if (n[r] && !fora.includes(r)) { v = v * 16 + r; j++; } for (; j < k; j++) v *= 16; return v; };
  if (g[4].length) return 7 * 2 ** 20 + g[4][0] * 16 + al([g[4][0]], 1);
  if (g[3].length && (g[3].length > 1 || g[2].length)) return 6 * 2 ** 20 + g[3][0] * 16 + Math.max(g[3][1] ?? -1, g[2][0] ?? -1);
  const h = reta(m); if (h >= 0) return 4 * 2 ** 20 + h;
  if (g[3].length) return 3 * 2 ** 20 + g[3][0] * 256 + al([g[3][0]], 2);
  if (g[2].length > 1) return 2 * 2 ** 20 + g[2][0] * 256 + g[2][1] * 16 + al(g[2].slice(0, 2), 1);
  if (g[2].length) return 2 ** 20 + g[2][0] * 4096 + al([g[2][0]], 3);
  return al([], 5);
}
const cat = (v) => Math.floor(v / 2 ** 20);
/* Projeto: 9 = flush, 8 = sequência nas duas pontas, 17 = os dois, 0 = nenhum */
function projeto(h, b) {
  const c = [...h, ...b], q = [0, 0, 0, 0]; let m = 0, mb = 0; c.forEach((x) => { q[x & 3]++; m |= 1 << (x >> 2); }); b.forEach((x) => mb |= 1 << (x >> 2));
  let k = 0; for (let r = 0; r < 13; r++) if (!(m >> r & 1) && reta(m | 1 << r) >= 0 && reta(mb | 1 << r) < 0) k++;
  return (q.some((x) => x === 4) ? 9 : 0) + (k >= 2 ? 8 : 0);
}
const BASE = "22 33 44 55 66 77 88 99 A2s A3s A4s A5s A6s A7s A8s A9s ATs K9s KTs KJs Q9s QTs QJs J9s JTs T8s T9s 98s 97s 87s 76s 65s 54s AJo ATo KQo KJo QJo JTo".split(" ");
const LARGA = [...BASE, ..."K5s K6s K7s K8s Q8s J8s T7s 86s 75s 64s A9o A8o A7o KTo QTo K9o T9o 98o".split(" ")];
const L_ = (s) => s.split(" ");
const PAGA = L_("22 33 44 55 66 77 88 99 TT JJ AQs AJs ATs KQs KJs QJs QTs JTs T9s 98s 87s 76s 65s AQo KQo");
const CEDO = L_("22 33 44 55 66 77 88 99 TT JJ QQ KK AA AKs AQs AJs ATs A5s A4s KQs KJs KTs QJs QTs JTs T9s 98s 87s AKo AQo AJo KQo");
const MEIO = [...CEDO, ...L_("A9s A8s A7s A6s A3s A2s K9s Q9s J9s 76s 65s 54s ATo KJo QJo")];
const TARDE = [...MEIO, ...L_("K8s K7s K6s K5s Q8s J8s T8s 97s 86s 75s A9o A8o A7o KTo QTo JTo T9o")];
const PAGA3 = L_("77 88 99 TT JJ QQ AKs AQs AJs ATs KQs KJs QJs JTs T9s 98s AKo AQo KQo");
const TRES = L_("TT JJ QQ KK AA AKs AQs AJs A5s A4s KQs KJs QJs JTs 76s AKo AQo");
const sem = (F, fora) => F.filter((m) => !L_(fora).includes(m));
const CEDO1 = sem(CEDO, "22 33 44 55 98s 87s T9s QTs"), MP_ = sem(CEDO, "22 33 44 98s 87s"), LJ_ = sem(MEIO, "22 33 QJo 65s 54s A2s"), HJ_ = sem(MEIO, "22"), CO_ = sem(TARDE, "A7o T9o K5s K6s 75s 86s J8s");
const PAGA_CEDO = L_("55 66 77 88 99 TT JJ AQs AJs ATs KQs KJs QJs JTs AQo"), PAGA_BTN = sem(PAGA, "KQo"), PAGA_SB = L_("77 88 99 TT JJ AQs AJs ATs KQs KJs AQo");
const faixa = (pos, papel, rival) => { // quem abre e quem paga muda com o lugar na mesa
  const cedo = ["UTG", "UTG+1", "MP"].includes(rival);
  if (papel === "abriu") return ["UTG", "UTG+1"].includes(pos) ? CEDO1 : pos === "MP" ? MP_ : pos === "LJ" ? LJ_ : pos === "HJ" ? HJ_ : pos === "CO" ? CO_ : TARDE;
  if (pos === "BB") return ["CO", "BTN", "SB"].includes(rival) ? LARGA : BASE;
  if (pos === "SB") return PAGA_SB; // o hero no SB aumenta ou larga: ver joga()
  return pos === "BTN" ? (cedo ? PAGA_BTN : PAGA) : cedo ? PAGA_CEDO : PAGA_BTN;
};
const abre = (nome) => { const a = RK.indexOf(nome[0]), b = RK.indexOf(nome[1]), L = []; for (let s = 0; s < 4; s++) for (let t = 0; t < 4; t++) if (a === b ? s < t : nome[2] === "s" ? s === t : s !== t) L.push([a * 4 + s, b * 4 + t, nome]); return L; };
function grupo(c, b) {
  const h = [c[0], c[1]], v = forca([...h, ...b]), k = cat(v);
  if (k >= 2) return "forte";
  if (k === 1) return Math.floor((v - 2 ** 20) / 4096) >= Math.max(...b.map((x) => x >> 2)) ? "alto" : "fraco";
  return b.length < 5 && projeto(h, b) ? "proj" : "nada";
}

const ORDEM="AA KK QQ JJ TT 99 88 AKs AQs 77 ATs AJs AKo AQo KQs 66 AJo ATo A8s KTs A9s KJs A7s 55 KQo KJo A9o QTs K9s QJs A5s A8o A4s A6s KTo K8s A7o K7s QJo A3s JTs K9o A6o K6s A2s A5o Q9s QTo A4o 44 Q8s K8o J9s JTo Q9o K4s A3o K7o K5s A2o Q8o Q7s J8s K3s 33 T9s K5o K6o Q6s K2s Q5s J9o T8s J8o J7s Q6o K4o T9o Q4s Q7o K2o Q2s Q3s J6s 98s K3o T8o T7s 22 97s J5s J7o Q5o Q4o J4s T6s J3s 98o Q3o 87s T7o J5o Q2o J6o J2s 96s T5s T6o T4s 86s J4o T3s 97o 87o 76s 95s T2s T5o 94s 85s J3o J2o 86o 96o 75s 65s 76o 93s T4o 92s T3o 95o 74s 84s 85o T2o 64s 54s 83s 75o 82s 94o 63s 65o 93o 84o 73s 53s 74o 92o 43s 52s 72s 83o 62s 64o 54o 42s 82o 53o 63o 73o 32s 43o 52o 72o 62o 32o 42o".split(" ");
const nc=n=>n.length===2?6:n[2]==="s"?4:12,topo=(p,de=0)=>{const L=[];let n=0;for(const m of ORDEM){if(n>=1326*p)break;if(n>=1326*de)L.push(m);n+=nc(m);}return L;};
const HU=(p,q)=>q==="abriu"?topo(.75):topo(.62,.1),BW=(p,q)=>q==="abriu"?topo(.45):topo(.55,.09),SP=(p,q,r)=>q==="abriu"?topo(p==="BTN"?.5:.45):p==="BB"?topo(r==="SB"?.55:.5,.1):topo(.25,.07);
const FX=m=>/^HU /.test(m)?HU:/^Blind war/.test(m)?BW:/^Spin/.test(m)?SP:faixa;
const ORD=["nada","proj","fraco","alto","forte"],ROT={nada:"Sem par",proj:"Projetos",fraco:"Pares fracos",alto:"Pares altos",forte:"Dois pares ou melhor"},COR={nada:"#6f6780",proj:"#1f7ae0",fraco:"#b8860b",alto:"#1f9d57",forte:"#d6336c",pre:"#9333d6"};
const ci=s=>RK.indexOf(s.slice(0,-1).replace("10","T"))*4+NP.indexOf(s.slice(-1)),esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const semMortas=(L,D)=>L.flatMap(abre).filter(c=>!D.includes(c[0])&&!D.includes(c[1]));
const conta=(V,b)=>{const G={};V.forEach(c=>{const g=grupo(c,b);G[g]=(G[g]||0)+1;});return G;};
/* Números que a própria pergunta cita, para a tabela bater com o texto */
const DO={"sem par":"nada","projetos":"proj","projetos que não vieram":"nada","pares fracos":"fraco","pares altos":"alto","dois pares ou melhor":"forte"};
const cita=s=>{const R={};String(s||"").split("\n").forEach(l=>{const m=/^• (\d+) ([^(:]+?)(?: \(\d+%\))?:/.exec(l);if(m&&DO[m[2]])R[DO[m[2]]]=+m[1];});return R;};
/* Refaz a mão: com que cartas cada adversário entrou e o que sobrou em cada street */
const abreVb=s=>{const L=[];for(let i=0;i<s.length;i+=2){const a=s.charCodeAt(i)-48,b=s.charCodeAt(i+1)-48,[x,y]=a>b?[a,b]:[b,a];L.push([x,y,RK[x>>2]+RK[y>>2]+(x>>2===y>>2?"":(x&3)===(y&3)?"s":"o")]);}return L;};
function trilhaVb(h,qi){const H=h.cartas.map(ci),A=h.acoes,E=[];h.perguntas.slice(0,qi+1).forEach((q,k)=>{if(!q.vb)return;const f=A.findIndex(a=>a.a==="pensa"&&a.q===k),b=A.slice(0,f).filter(a=>a.rua).flatMap(a=>a.cartas).map(ci),x=[q.rua,abreVb(q.vb),b];if(E.length&&E.at(-1)[0]===q.rua)E[E.length-1]=x;else E.push(x);});return E.length?{T:[{p:h.rival,E}],H,ok:true,R:{},vb:1}:null;}
function trilha(h,qi){
 if(h.perguntas?.some(q=>q.vb))return trilhaVb(h,qi);if(h.fmt==="completa")return null;
 if(h.cartas?.length!==2||!/^(qz|fx|mod)-/.test(h.id||""))return null;
 const A=h.acoes,k=A.findIndex(a=>a.rua),pre=k<0?A:A.slice(0,k),sobe=pre.filter(a=>a.a==="raise"),paga=pre.filter(a=>a.a==="call").map(a=>a.p);if(k<0||!sobe.length)return null;
 const ab=sobe[0].p,tri=sobe.length>1,quem=ab===h.hero?(tri?[sobe[1].p]:paga):[ab],F=FX(h.mesa||""),H=h.cartas.map(ci),todas=A.filter(a=>a.rua).flatMap(a=>a.cartas).map(ci),P=h.perguntas?.length?h.perguntas:[h],Q=P[qi]||P[0],R=cita(Q.detalhe||Q.pergunta);
 const refaz=(p,mortas)=>{const nomes=tri?(ab===h.hero?TRES:PAGA3):F(p,ab===h.hero?"pagou":"abriu",h.hero);let V=semMortas(nomes,mortas);const E=[["Pré-flop",V,[]]];let b=[];
  for(let i=k;i<A.length;i++){const a=A[i];if(a.rua){b=[...b,...a.cartas.map(ci)];E.push([a.rua,V,b]);}else if(a.a==="pensa"&&(a.q===undefined||a.q===qi))break;else if(a.p===p&&a.a==="call"){V=V.filter(c=>grupo(c,b)!=="nada");}}
  const ult=A.findIndex(a=>a.a==="pensa"&&(a.q===undefined||a.q===qi)),at=A[ult-1];return{p,E,ap:!!at&&at.p===p&&at.a==="bet"};};
 const bate=T=>{const[,V,b]=T.E.at(-1),G=conta(V,b);return Object.keys(R).every(g=>(G[g]||0)===R[g]);};
 const T=quem.map(p=>{let M=[...H,...todas],t=refaz(p,M);if(quem.length<2&&Object.keys(R).length&&!bate(t))for(let x=0;x<52;x++){if(M.includes(x))continue;const u=refaz(p,[...M,x]);if(bate(u)){t=u;break;}}return t;});
 return{T,H,ok:quem.length>1||bate(T[0]),R};}
/* "55+, A7s+, AJs a A8s, KQo" vira lista de mãos */
function le(s){const O=new Set(),v=c=>RK.indexOf(c);s.replace(/10/g,"T").replace(/([2-9TJQKA]{2}[so]?) a ([2-9TJQKA]{2}[so]?)/g,(_,a,b)=>{const p=a[0]===a[1],x=v(a[1]),y=v(b[1]);for(let i=Math.min(x,y);i<=Math.max(x,y);i++)O.add(p?RK[i]+RK[i]:a[0]+RK[i]+a[2]);return"";})
 .replace(/([2-9TJQKA])([2-9TJQKA])([so]?)(\+?)/g,(_,a,b,t,m)=>{if(a===b)for(let i=v(a);i<(m?13:v(a)+1);i++)O.add(RK[i]+RK[i]);else for(let i=v(b);i<(m?v(a):v(b)+1);i++)O.add(a+RK[i]+t);return"";});return[...O].filter(n=>ORDEM.includes(n));}
function doTexto(q){const T=[],s=q.pergunta||"",IT="(?:pares )?[2-9TJQKA]{2}[so]?\\+?(?: a [2-9TJQKA]{2}[so]?)?",LI=IT+"(?:, "+IT+")*";let m;
 const r1=new RegExp("• (\\S+) paga com (\\d+)% das mãos: ("+LI+")","g");while(m=r1.exec(s))T.push([`${m[1]} paga`,m[3],`Mãos com que o ${m[1]} paga o all-in`]);if(T.length)return T;
 if(m=new RegExp("O (\\S+) aumenta com \\d+% das mãos\\. Contra all-in, ele paga com: ("+LI+")").exec(s)){T.push([`${m[1]} paga`,m[2],`Mãos com que o ${m[1]} paga o all-in`]);const z=new RegExp("só paga com: ("+LI+")").exec(s);if(z)T.push(["Quem fala depois",z[1],"Mãos com que paga quem fala depois de você"]);return T;}
 const r2=new RegExp("(?:[oO] )(UTG\\+?1?|MP|LJ|HJ|cutoff|botão|small blind|big blind|CO|BTN|SB|BB)([^.;()]*)\\(("+LI+")\\)","g");while(m=r2.exec(s)){const u=m[1][0].toUpperCase()+m[1].slice(1);T.push([u,m[3],`${u}${m[2].replace(/\s+$/,"")}`]);}
 return T;}
function grade(V,b,H,fim){const N={};V.forEach(c=>{const x=N[c[2]]||(N[c[2]]={n:0});const g=b.length?grupo(c,b):"pre";x.n++;x[g]=(x[g]||0)+1;});const me=(()=>{const[a,c]=[...H].sort((x,y)=>y-x);return RK[a>>2]+RK[c>>2]+(a>>2===c>>2?"":(a&3)===(c&3)?"s":"o");})();let s="";
 for(let i=12;i>=0;i--)for(let j=12;j>=0;j--){const n=i===j?RK[i]+RK[i]:i>j?RK[i]+RK[j]+"s":RK[j]+RK[i]+"o",x=N[n];let bg="rgba(255,255,255,.07)";
  if(x){let de=0;const L=["pre",...ORD].filter(g=>x[g]).map(g=>{const a=de;de+=100*x[g]/x.n;return`${COR[g]} ${a}% ${de}%`;});bg=`linear-gradient(90deg,${L.join(",")})`;}
  s+=`<i style="background:${bg};color:${x?"#fff":"rgba(255,255,255,.42)"}${n===me?";outline:2px solid #e6ff00;outline-offset:-1px":""}">${n}${fim?`<u>${x?x.n:""}</u>`:""}</i>`;}
 return`<div class="cbg">${s}</div>`;}
function painel(titulo,V,b,H,fim,nota){const T=V.length;let s=`<p class="cbt"><b>${esc(titulo)}</b></p>`;
 if(b.length){const G=conta(V,b),eu=forca([...H,...b]);s+=`<div class="cbl">${ORD.filter(g=>G[g]).map(g=>{const C=V.filter(c=>grupo(c,b)===g),w=C.filter(c=>forca([c[0],c[1],...b])<eu).length,p=C.filter(c=>forca([c[0],c[1],...b])>eu).length,e=C.length-w-p,nm=b.length===5&&g==="nada"?"Sem par (inclui projetos que não vieram)":ROT[g];
   const por={};C.forEach(c=>por[c[2]]=(por[c[2]]||0)+1);const nomes=Object.entries(por).sort((x,y)=>ORDEM.indexOf(x[0])-ORDEM.indexOf(y[0]));
   return`<details${fim?"":" "}><summary><span style="background:${COR[g]}"></span><b>${G[g]} ${nm}</b> · ${Math.round(100*G[g]/T)}%${fim?`<em>${w?`você ganha de ${w}`:""}${w&&p?", ":""}${p?`perde de ${p}`:""}${e?`${w||p?", ":""}empata com ${e}`:""}</em>`:""}</summary><p>${nomes.map(([n,q])=>fim?`${n} (${q})`:n).join(", ")}</p></details>`;}).join("")}</div>`;
  if(fim){const w=V.filter(c=>forca([c[0],c[1],...b])<eu).length,e=V.filter(c=>forca([c[0],c[1],...b])===eu).length;s+=`<p class="cbt">Agora você está na frente de <b>${w} de ${T}</b> combos (${Math.round(100*w/T)}%)${e?` e empata com ${e}`:""}.</p>`;}}
 return s+grade(V,b,H,fim)+(nota?`<small>${esc(nota)}</small>`:"");}
/* Como pensar com os combos. Durante a prova só faz as perguntas; na correção responde cada uma com os números da mão */
/* Próxima carta: em quantas ela melhora ou piora a sua situação. Boa = você passa a ganhar de pelo menos 8 em cada 100 combos a mais. Ruim = o contrário */
function proximas(V,b,H){const usa=new Set([...H,...b]),frente=(L,m)=>{const eu=forca([...H,...m]);let p=0;L.forEach(c=>{const x=forca([c[0],c[1],...m]);p+=x<eu?1:x===eu?.5:0;});return L.length?p/L.length:0;},base=frente(V,b),B=[],R=[];
 for(let k=0;k<52;k++){if(usa.has(k))continue;const L=V.filter(c=>c[0]!==k&&c[1]!==k);if(!L.length)continue;const d=frente(L,[...b,k])-base;if(d>=.08)B.push([k,d]);else if(d<=-.08)R.push([k,d]);}
 const escreve=L=>{const G={};L.forEach(([k,d])=>{const g=G[k>>2]||(G[k>>2]={n:[],d:0});g.n.push(k&3);g.d+=Math.abs(d);});const E=Object.entries(G).sort((x,y)=>y[1].d/y[1].n.length-x[1].d/x[1].n.length||y[0]-x[0]),nm=r=>RK[r].replace("T","10");return E.slice(0,6).map(([r,g])=>{const sobra=[0,1,2,3].filter(n=>!usa.has(r*4+n)).length;return g.n.length===sobra?nm(r):g.n.sort().map(n=>nm(r)+NP[n]).join(" ");}).join(", ")+(E.length>6?" e outras":"");};
 return{b:B.length,r:R.length,tb:escreve(B),tr:escreve(R),t:52-usa.size};}
const mn=n=>`${n} ${n===1?"mão":"mãos"}`;
function raciocinio(V,b,H,fim,ap,q,varios){if(!b.length||!V.length)return"";/* decidindo se paga: a conversa é sobre a aposta dele, não sobre a sua */if(!ap&&(q?.opcoes||[]).some(o=>/^(Pagar|Foldar)/.test(o[0]))){if(varios)return"";ap=true;}const rio=b.length===5,li=a=>`<div class="cbr"><b>🧠 Como pensar com esses combos</b><ol>${a.map(x=>`<li>${x}</li>`).join("")}</ol>`;
 if(!fim)return li(["Qual grupo tem mais combos? É o que ele mais tem.","De quais grupos a sua mão ganha, e de quais ela perde?",...(ap?["Ele apostou. Quais dessas mãos apostariam: as fortes ou as que não têm nada?","Contando os blefes, você ganha vezes suficientes pelo preço que ele cobra?"]:["Se você apostar, quais mãos piores pagam?","E quais mãos melhores largariam?"]),...(rio?[]:["Que cartas ajudam você na próxima street? E quais atrapalham?"]),"Qual é o seu plano: ganhar mais de mãos piores, fazer mãos melhores largarem ou gastar pouco?"])+"</div>";
 const T=V.length,eu=forca([...H,...b]),pc=n=>Math.round(100*n/T)+"%",C=g=>V.filter(c=>grupo(c,b)===g),v=c=>forca([c[0],c[1],...b]),G=conta(V,b),mais=ORD.filter(g=>G[g]).sort((x,y)=>G[y]-G[x])[0],nome=g=>rio&&g==="nada"?"sem par":ROT[g].toLowerCase(),w=V.filter(c=>v(c)<eu).length,l=V.filter(c=>v(c)>eu).length;
 const pior=["fraco","alto","forte"].reduce((a,g)=>a+C(g).filter(c=>v(c)<eu).length,0),proj=C("proj").filter(c=>v(c)<eu).length,larga=["nada","proj","fraco"].reduce((a,g)=>a+C(g).filter(c=>v(c)>eu).length,0),dura=["alto","forte"].reduce((a,g)=>a+C(g).filter(c=>v(c)>eu).length,0),ar=C("nada").concat(C("proj")).filter(c=>v(c)<eu).length;
 const A=[`<b>O que ele mais tem?</b> ${ROT[mais]==="Sem par"?"Mãos sem par":ROT[mais]}: ${G[mais]} de ${T} combos (${pc(G[mais])}).`,
  `<b>Você está na frente?</b> Ganha de ${w} e perde de ${l}. ${w/T>=.6?"Está na frente da maior parte.":w/T<=.4?"Está atrás da maior parte.":"Está perto do meio: ganha de umas, perde de outras."}`];
 if(ap)A.push(`<b>Quem aposta assim?</b> Conte os dois lados: ${mn(ar)} sem par feito que você vence e que ele poderia usar como blefe, e ${mn(dura)} de par alto ou melhor que vencem você. Essa conta é de antes da aposta: ele não aposta todas.`,`<b>Vale o preço?</b> Some o pote com a aposta. Quanto menor a aposta, menos vezes você precisa ganhar para pagar.`);
 else A.push(`<b>Se você apostar, quem paga perdendo?</b> ${pior?`${mn(pior)} com par ou melhor`:"Quase nenhuma mão com par"}${proj&&!rio?`, e mais ${mn(proj)} com projeto, que ainda ${proj===1?"pode":"podem"} passar você`:""}. ${pior+(rio?0:proj)>l?"É mais do que as que vencem você: apostar por valor começa a fazer sentido.":"É menos do que as que vencem você: apostar por valor rende pouco."}`,`<b>E quais mãos melhores largariam?</b> ${larga?`${mn(larga)} mais fracas entre as que vencem você. É delas que um blefe vive.`:"Quase nenhuma."}${dura?` ${larga?`As outras ${dura}`:`As ${dura} que vencem você`}, de par alto ou melhor, costumam pagar.`:""}`);
 const best=(q?.opcoes||[]).find(o=>o[1]===Math.max(...q.opcoes.map(o=>o[1]))),X=rio?null:proximas(V,b,H),cz=n=>`${n} ${n===1?"carta":"cartas"}`;
 if(X)A.push(`<b>E a próxima carta?</b> Das ${X.t} que faltam: ${X.b?`<span style="color:#7dffb0">${cz(X.b)} ${X.b===1?"boa":"boas"}</span> (${X.tb})`:"nenhuma melhora muito a sua situação"}; ${X.r?`<span style="color:#ff9dac">${cz(X.r)} ${X.r===1?"ruim":"ruins"}</span> (${X.tr})`:"nenhuma piora muito"}. As outras mudam pouco.`);
 /* O plano explica a melhor jogada com os números da mão */
 const o=best?best[0]:"",valor=pior+(rio?0:proj)>l,tipo=/^(Apost|\d+% do pote)/.test(o)?"aposta":/^Dar check/.test(o)?"check":/^Pagar/.test(o)?"paga":/^Foldar/.test(o)?"larga":/^(Aumentar|All-in)/.test(o)?"sobe":"";let pl="";
 if(tipo==="aposta"||tipo==="sobe")pl=(valor||(ap&&w>l)?`Ganhar mais fichas das mãos piores.${X&&X.r>=8?` Também cobra caro para ele ver as ${cz(X.r)} ruins para você.`:""}`:larga||ap?`Pressionar: fazer mãos melhores largarem.${X&&X.b>=4?` Se ele pagar, você ainda tem ${cz(X.b)} boas para virar.`:""}`:"");
 else if(tipo==="check")pl=w>=l?(valor?`Manter o pote pequeno. A conta de quem paga é boa, mas aqui outra coisa pesou mais: veja a explicação da mão.`:`Manter o pote pequeno. Você ganha de muitas, mas poucas delas pagariam uma aposta.`):`Não colocar mais fichas agora.${X&&X.b?` De graça, você ainda vê se vem uma das ${cz(X.b)} boas.`:""}`;
 else if(tipo==="paga")pl=w>=l?`Deixar ele continuar apostando com as mãos piores.`:`Pagar porque o preço cabe na conta.${X&&X.b>=4?` Você tem ${cz(X.b)} boas para melhorar.`:""}`;
 else if(tipo==="larga")pl=`Guardar as fichas. Você perde de ${l} combos${X?X.b?`. ${cz(X.b)} ${X.b===1?"ajuda":"ajudam"} bastante, mas não paga o preço`:", e nenhuma carta ajuda bastante":""}.`;
 if(pl)A.push(`<b>Qual é o plano?</b> ${pl}${X&&tipo!=="larga"&&!/^All-in/.test(o)&&(X.b||X.r)?` <b>Depois:</b> ${X.b?"se vier carta boa, siga firme":""}${X.b&&X.r?"; ":""}${X.r?"se vier ruim, refaça a conta antes de pôr mais fichas":""}.`:""}`);
 return li(A)+(best?`<p>Junte essa conta com o tamanho do pote e das pilhas. Nesta mão, a melhor era: <b>${esc(best[0])}</b>.${!ap&&pior+(rio?0:proj)>l&&/^Dar check/.test(best[0])?" Aqui a conta dos combos não bastou: a explicação da mão mostra o que pesou mais.":""}</p>`:"")+"</div>";}
let N=0;
window.combosHTML=(h,qi=0,fim=true)=>{try{const P=h.perguntas?.length?h.perguntas:[h],q=P[qi],abas=[];let nota="";const tr=trilha(h,qi);
 if(tr){if(!tr.ok)return"";const var1=tr.T.length<2;tr.T.forEach(t=>t.E.forEach(([r,V,b],i)=>{if(!var1&&i<t.E.length-1)return;const ant=i?t.E[i-1][1].length:0;abas.push([var1?`${r} · ${V.length}`:`${t.p} · ${V.length}`,painel(`${r}: ${V.length} combos do ${t.p}${t.ap&&i===t.E.length-1?" antes de ele apostar":""}${var1&&i&&ant>V.length?`. Antes eram ${ant}: ${ant-V.length} já saíram`:""}`,V,b,tr.H,fim)+(i===t.E.length-1?raciocinio(V,b,tr.H,fim,t.ap,q,!var1):"")]);}));
  nota="Faixa de estudo: mãos que um jogador comum teria nesta posição. As cartas da sua mão e da mesa já saíram da conta.";}
 else{if(h.cartas?.length!==2)return"";const H=h.cartas.map(ci),A=h.acoes||[],tq=A.some(a=>a.q!==undefined);let b=[],fimA=-1;A.forEach((a,i)=>{if(a.a==="pensa"&&(!tq||a.q===qi))fimA=i;});for(let i=0;i<A.length&&(fimA<0||i<fimA);i++)if(A[i].rua)b.push(...A[i].cartas.map(ci));
  doTexto(q).forEach(([nm,s,tt])=>{const V=semMortas(le(s),[...H,...b]);if(V.length)abas.push([`${nm} · ${V.length}`,painel(`${tt}: ${V.length} combos`,V,[],H,fim)]);});
  nota="Faixa citada na pergunta, antes do flop. As cartas da sua mão e da mesa já saíram da conta.";}
 if(!abas.length)return"";const id="cb"+(++N),u=abas.length-1,ini=tr?u:0;
 return`<details class="cb" id="${id}"${fim?" open":""}><summary>📊 ${tr?"Os combos dele em cada street":"As mãos dele, em combos"}</summary><div class="cba" role="group">${abas.map((a,i)=>`<button type="button" data-cb="${id}" data-i="${i}" aria-pressed="${i===ini}">${esc(a[0])}</button>`).join("")}</div>${abas.map((a,i)=>`<div class="cbp" data-p="${i}"${i===ini?"":" hidden"}>${a[1]}</div>`).join("")}<small>${fim?"O número em cada quadrado é quantos combos daquela mão ainda são possíveis. ":""}s = mesmo naipe, o = naipes diferentes. Contorno amarelo: a sua mão. ${nota}</small></details>`;}catch(e){console.warn("combos",e);return"";}};
/* Quadrinho sempre aberto: as mãos que sobraram para o adversário nesta hora, com a frequência de cada tipo. Toque abre a tabela grande */
const celas=(cor,me)=>{let s="";for(let i=12;i>=0;i--)for(let j=12;j>=0;j--){const n=i===j?RK[i]+RK[i]:i>j?RK[i]+RK[j]+"s":RK[j]+RK[i]+"o",c=cor(n);s+=`<i${c?"":` class="x"`} style="background:${c||"rgba(255,255,255,.07)"}${n===me?";outline:2px solid #e6ff00;outline-offset:-1px;z-index:1":""}">${n}</i>`;}return`<span class="mng" aria-hidden="true">${s}</span>`;};
const minha=H=>{const[a,c]=[...H].sort((x,y)=>y-x);return RK[a>>2]+RK[c>>2]+(a>>2===c>>2?"":(a&3)===(c&3)?"s":"o");};
const lin=(cor,t)=>`<span class="mnl"><u style="background:${cor}"></u>${t}</span>`;
window.miniHTML=(h,qi=0,respondeu=false)=>{try{if(h.cartas?.length!==2)return"";const P=h.perguntas?.length?h.perguntas:[h],q=P[qi],H=h.cartas.map(ci),me=minha(H);
 if(respondeu&&q.eu){const e=q.eu,t=new Set(e.tri||[]),p=new Set(e.paga||[]),a=new Set(e.abre||[]),n=S=>S.reduce((x,m)=>x+nc(m),0)/1326,ambos=[...t].filter(m=>p.has(m)),R="#e0364c",G="#1f9d57",pc=x=>Math.round(100*x)+"%";
  return`<div class="mn"><b>${esc(e.t)}</b>${celas(m=>a.has(m)?R:t.has(m)&&p.has(m)?`linear-gradient(90deg,${R} 50%,${G} 50%)`:t.has(m)?R:p.has(m)?G:"",me)}${a.size?lin(R,`Abre ${pc(n([...a]))}`)+lin("#555",`Larga ${pc(1-n([...a]))}`):lin(R,`3-bet ${pc(n([...t])-n(ambos)/2)}`)+lin(G,`Paga ${pc(n([...p])-n(ambos)/2)}`)+lin("#555",`Larga ${pc(1-n([...new Set([...t,...p])]))}`)}</div>`;}
 const L=[],tr=trilha(h,qi);
 if(tr){if(!tr.ok)return"";tr.T.slice(0,2).forEach(t=>{const[,V,b]=t.E.at(-1);L.push([V,b,t.E[0][1],tr.T.length>1?t.p:"dele"]);});}else{if(h.fmt==="completa")return"";doTexto(q).slice(0,2).forEach(d=>{const V=semMortas(le(d[1]),H);if(V.length)L.push([V,[],null,d[0]]);});if(!L.length)return"";}
 const um=([V,b,V0,quem])=>{
 const N={};V.forEach(c=>{const x=N[c[2]]||(N[c[2]]={n:0}),g=b.length?grupo(c,b):"pre";x.n++;x[g]=(x[g]||0)+1;});const foi=new Set((V0||[]).map(c=>c[2]));
 const cor=n=>{const x=N[n];if(!x)return foi.has(n)?"rgba(147,51,214,.28)":"";let de=0;const L=["pre",...ORD].filter(g=>x[g]).map(g=>{const a=de;de+=100*x[g]/x.n;return`${COR[g]} ${a}% ${de}%`;});return`linear-gradient(90deg,${L.join(",")})`;};
 const G=b.length?conta(V,b):{},RM={nada:"Nada",proj:"Projeto",fraco:"Par fraco",alto:"Par alto",forte:"2 pares ou +"};
 return`<div class="mnq"><b>${quem==="dele"?"As mãos dele":esc(quem)}</b>${celas(cor,me)}${b.length?[...ORD].reverse().filter(g=>G[g]).map(g=>lin(COR[g],`${RM[g]} ${Math.round(100*G[g]/V.length)}%`)).join(""):lin(COR.pre,`${Math.round(100*V.length/1326)}% das mãos`)}<span class="mnl">${V.length} combos${V0&&b.length&&V0.length>V.length?` de ${V0.length}`:""}</span></div>`;};
 return`<div class="mn${L.length>1?" dois":""}" data-mini="1" title="Toque para ver a tabela grande">${L.map(um).join("")}</div>`;}catch(e){console.warn("mini",e);return"";}};
window.combosConfere=(h,qi)=>{const t=trilha(h,qi);return t?{ok:t.ok,cita:Object.keys(t.R).length}:null;};
if(typeof document==="undefined")return;
document.addEventListener("click",e=>{if(e.target.closest?.("[data-mini]")){const d=document.querySelector("#cbx details.cb, .cb");if(d){d.open=true;d.scrollIntoView({behavior:"smooth",block:"nearest"});}return;}const b=e.target.closest?.("[data-cb]");if(!b)return;const d=document.getElementById(b.dataset.cb);d.querySelectorAll("[data-cb]").forEach(x=>x.setAttribute("aria-pressed",x===b));d.querySelectorAll(".cbp").forEach(p=>p.hidden=p.dataset.p!==b.dataset.i);});
const st=document.createElement("style");st.textContent=`.mn{display:block;width:100%;max-width:440px;margin:12px auto;padding:8px;border:2px solid rgba(199,125,255,.6);border-radius:10px;background:#0d0717;color:#fff;font:600 12px/1.3 Inter,system-ui,sans-serif;text-align:left;cursor:pointer}.mn b{display:block;font-size:16px;margin-bottom:6px}.mng{display:grid;grid-template-columns:repeat(13,minmax(0,1fr));gap:1px;margin-bottom:5px}.mng i{aspect-ratio:1;border-radius:3px;font:700 clamp(9px,2.75vw,12px)/1 Inter,system-ui,sans-serif;letter-spacing:-.03em;display:flex;align-items:center;justify-content:center;color:#fff;text-shadow:0 0 2px #000,0 0 2px #000;min-width:0;position:relative}.mng i.x{color:rgba(255,255,255,.38);text-shadow:none}.mnl{display:inline-block;font-size:14px;line-height:1.6;font-weight:600;margin-right:12px}.mnl u{display:inline-block;width:9px;height:9px;border-radius:2px;margin-right:5px}.mn.dois .mnq+.mnq{margin-top:12px;padding-top:10px;border-top:1px solid rgba(199,125,255,.4)}@media(min-width:1000px){.mn.dois{max-height:calc(100vh - 110px);overflow:auto}.mn.dois .mng{max-width:min(100%,calc(50vh - 130px))}.mn.dois .mnl{font-size:12px}.mn{position:fixed;right:18px;top:90px;width:min(460px,calc(50vw - 330px));min-width:300px;padding:12px;margin:0;z-index:5}.mng i{font-size:clamp(9px,.8vw,13px)}.mn.dois .mng i{font-size:clamp(7px,calc((50vh - 130px)/31),13px);border-radius:2px}}.cb{border:2px solid rgba(199,125,255,.55);border-radius:12px;padding:10px;margin:12px 0;background:rgba(0,0,0,.28);text-align:left;font:400 14px/1.45 Inter,system-ui,sans-serif;color:#fff}.cb>summary{cursor:pointer;font-weight:800;font-size:16px;color:#e0b3ff;padding:4px 0}.cb small{display:block;color:rgba(255,255,255,.7);font-size:12px;margin-top:8px}.cba{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.cba button{border:2px solid rgba(199,125,255,.5);background:none;color:#fff;border-radius:999px;padding:8px 12px;font:700 13px Inter,system-ui,sans-serif;cursor:pointer}.cba button[aria-pressed=true]{background:#8a1fd0;border-color:#c77dff}.cbr{margin:12px 0 4px;padding:10px 12px;border-left:4px solid #e6ff00;border-radius:8px;background:rgba(230,255,0,.07)}.cbr ol{margin:6px 0;padding-left:20px}.cbr li{margin:6px 0}.cbr p{margin:6px 0 0;color:#fff}.cb .cbt{margin:8px 0;color:#fff}.cbg{display:grid;grid-template-columns:repeat(13,minmax(0,1fr));gap:1px;max-width:480px;margin:8px 0}.cbg i{font:700 9px/1.15 Inter,system-ui,sans-serif;text-align:center;padding:4px 0 3px;border-radius:3px;min-width:0;text-shadow:0 0 2px #000}.cbg u{display:block;text-decoration:none;font-size:9px;min-height:10px;font-weight:600}.cbl details{border-bottom:1px solid rgba(255,255,255,.12);padding:2px 0}.cbl summary{cursor:pointer;padding:6px 0}.cbl summary span{display:inline-block;width:13px;height:13px;border-radius:3px;margin-right:7px;vertical-align:-2px}.cbl em{display:block;font-style:normal;color:rgba(255,255,255,.75);padding-left:20px}.cb .cbl p{margin:2px 0 8px 20px;color:rgba(255,255,255,.88);font-size:14px}`;document.head.append(st);
})();
