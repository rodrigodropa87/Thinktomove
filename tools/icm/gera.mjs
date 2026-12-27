import fs from "fs";import {L as T,A,B,D,I,N} from "./banco.mjs";import {C,icm,G,monta,faixa,eq} from "./motor.mjs";import {PAY} from "./cen.mjs";
const X=T.map(([t,o])=>[t,{...o}]);const up=(i,p)=>Object.assign(X[i][1],p);
up(5,{t:.95});up(11,{t:.95});up(6,{t:.15,peq:6.5});up(19,{t:.85});
up(20,{pot:25.9});up(21,{pot:22.9});up(23,{pot:31.9});up(24,{pot:17.9});up(25,{pot:15.9,bet:10,st:[35,0,22,20]});
const ORD=[15,0,20,9,2,16,22,6,12,25,5,19,21,14,24,4,17,8,11,23];
const br=(x,n=1)=>(+x).toLocaleString("pt-BR",{maximumFractionDigits:n,minimumFractionDigits:0}),pc=x=>Math.round(100*x)+"%",us=x=>"US$ "+Math.round(x);
const ROT={nada:"Sem par",proj:"Projetos",fraco:"Pares fracos",alto:"Par alto",forte:"Dois pares ou melhor"},NP={BTN:"botão",CO:"CO",HJ:"HJ",SB:"small blind",BB:"big blind"};
const nomeb=b=>b.map(x=>x.slice(0,-1)).join("-"),art=p=>p==="SB"?"o small blind":p==="BB"?"o big blind":p==="BTN"?"o botão":"o "+p;
const Q=[],log=[];
for(const i of ORD){const[t,o]=X[i],r={A,B,D}[t](o),h=o.h,n=o.st.length,P=PAY[n];const vill=o.v,cr=t==="A"&&o.de;
 const V=monta(o.vr,[...o.h,...o.b].map(C)),cnt=k=>V.filter(c=>G(c,o.b.map(C))===k).length;let g,ops,w,ctx,q,val,best;const eu=t==="B"||o.de?(o.de):"BB";
 const abriu=(t==="B"||cr||(t==="D"&&o.de));
 const hist=abriu?`Você abriu no ${NP[o.de]} e o big blind pagou.`:`${art(vill)[0].toUpperCase()+art(vill).slice(1)} abriu e você defendeu o big blind.`;
 if(t==="A"){const pr=o.bet/(o.pot+o.bet);
  g=N.filter(k=>cnt(k)).map(k=>[ROT[k],o.ap.includes(k)?(o.pg.includes(k)?"aposta e não larga":"aposta e larga"):"não aposta assim",cnt(k)]);
  ctx=`${hist} ${cr?`Você apostou, e ele deu check-raise. Ele faz isso com tudo, menos com par ${o.ap.includes("alto")?"fraco":"fraco ou alto"}.`:`Você deu check, e ele apostou ${br(o.bet)} bb, como faz com o range inteiro.`} Se você só pagar, ele atira de novo no turn ${pc(o.t)} das vezes.`;
  q=`Faltam ${br(o.bet)} bb para você pagar. O que você faz?`;
  val={"Foldar":r.fold,"Pagar":r.call,"Aumentar pouco":r.peq,"All-in":r.jam};
  const k={fold:r.fold,call:r.call,peq:r.peq,jam:r.jam};best=Object.entries(k).sort((a,b)=>b[1]-a[1]);const b=best[0][0];
  const verbo=cr?"Voltar para":"Aumentar para";
  ops=[["fold",`Foldar: sem par, na mesa final não se blefa`,`Vale ${us(r.fold)}. Largar é de graça, mas ${b==="fold"?"aqui é o melhor mesmo: ele não larga o bastante.":"deixa dinheiro para quem aposta com tudo."}`],
   ["call",`Pagar ${br(o.bet)} bb: ele para no turn ${pc(1-o.t)} das vezes e eu levo o pote`,`Vale ${us(r.call)}. ${b==="call"?`Ele desiste ${pc(1-o.t)} das vezes, e você arrisca pouco.`:`Nas outras ${pc(o.t)}, você paga e larga no turn.`}`],
   ["peq",`${verbo} ${br(o.peq)} bb e largar se ele for all-in: ele larga ${pc(r.F)}`,`Vale ${us(r.peq)}. Precisa de ${pc(r.np)} de fold, e ele larga ${pc(r.F)}.`],
   ["jam",`All-in de ${br(r.ri)} bb: ele larga ${pc(r.F)} e, pago, ganho ${pc(r.e)}`,`Vale ${us(r.jam)}. ${r.nj<=0?"Mesmo pago, você já está bem.":`Pelo ICM, precisa de ${pc(r.nj)} de fold${r.nc>0?`; em fichas, seriam ${pc(r.nc)}`:""}. Ele larga ${pc(r.F)}.`}`],
   b==="call"?["x",`${verbo} ${br(o.peq)} bb e pagar o all-in: já coloquei fichas demais`,`É o mesmo que ir all-in: vale ${us(r.jam)}.`]:["x",`Pagar ${br(o.bet)} bb: o preço pede só ${pc(pr)} e a minha mão ainda melhora`,`Vale os mesmos ${us(r.call)}. O preço é bom, mas você quase nunca chega ao river: ele atira de novo ${pc(o.t)} das vezes.`]].map(x=>[x[1],x[0]===b?1:0,x[2]]);
  w={peq:`Aumento pequeno: arrisca ${br(o.peq)} bb em vez de ${br(r.ri)} e tira as mesmas mãos do caminho.`,jam:r.e>.3?`Você tem fold e tem equidade: pago, ainda ganha ${pc(r.e)}. É a mão certa para colocar tudo.`:`Ele larga quase tudo, e o aumento pequeno deixa você preso ao pote.`,fold:`Ele só larga ${pc(r.F)}. Agressivo não é o mesmo que alguém que larga: neste board, ele tem mãos demais para continuar.`,call:`Ele atira uma vez e desiste. Pagar custa ${br(o.bet)} bb e deixa o erro com ele.`}[b];
  q=q;log.push([i,t,b,(best[0][1]-best[1][1]).toFixed(1)])}
 if(t==="B"){g=N.filter(k=>cnt(k)).map(k=>[ROT[k],o.l1.includes(k)?"larga para qualquer aposta":o.l2.includes(k)?"paga a pequena, larga a grande":"paga as duas",cnt(k)]);
  const Vp=V.filter(c=>["alto","forte"].includes(G(c,o.b.map(C)))),Fj=1-Vp.length/V.length,e=eq(o.h.map(C),o.b.map(C),Vp),ri=Math.min(o.st[0],o.st[1]);const jam=Fj*I(o,o.pot,0)+(1-Fj)*(e*I(o,o.pot+ri,-ri)+(1-e)*I(o,-ri,o.pot+ri));
  ctx=`${hist} Você não acertou o flop, e ele deu check. Se você der check também, ele ataca o turn ${pc(o.t)} das vezes, e você larga.`;q=`Pote de ${br(o.pot)} bb. O que você faz?`;
  const k={check:r.check,b1:r.b1,b2:r.b2,jam};best=Object.entries(k).sort((a,b)=>b[1]-a[1]);const b=best[0][0];val={"Check":r.check,[`Apostar ${br(o.b1)} bb`]:r.b1,[`Apostar ${br(o.b2)} bb`]:r.b2,"All-in":jam};
  ops=[["check",`Dar check: ele me deixa em paz ${pc(1-o.t)} das vezes`,`Vale ${us(r.check)}.${b==="check"?" As apostas perdem mais do que ganham neste board.":` Você entrega o pote ${pc(o.t)} das vezes.`}`],
   ["b1",`Apostar ${br(o.b1)} bb: ele larga ${pc(r.F1)} e preciso de ${pc(r.n1)}`,`Vale ${us(r.b1)}. ${b==="b1"?"Aposta barata, que lucra com folga.":r.F1<r.n1?"Ele larga menos do que você precisa.":"Lucra, mas não é a que mais rende."}`],
   ["b2",`Apostar ${br(o.b2)} bb: ele larga ${pc(r.F2)} e preciso de ${pc(r.n2)}`,`Vale ${us(r.b2)}. ${b==="b2"?"A aposta maior tira também os pares fracos.":r.F2===r.F1?"Ele larga as mesmas mãos da aposta pequena, e você arrisca mais.":"Não rende o bastante."}`],
   ["jam",`All-in de ${br(ri)} bb: ele larga ${pc(Fj)}`,`Vale ${us(jam)}. Arrisca ${br(ri)} bb para ganhar ${br(o.pot)}: quando ele paga, você quase sempre está atrás.`],
   b==="check"?["x",`Apostar ${br(o.b2)} bb: agressor respeita aposta grande`,`Neste board ele larga só ${pc(r.F2)}. Vale ${us(r.b2)}.`]:["x",`Dar check: errei o flop, então a mão acabou`,`Vale os mesmos ${us(r.check)}. Ele também erra a maioria dos flops.`]].map(x=>[x[1],x[0]===b?1:0,x[2]]);
  w={check:"Board conectado bate no range do big blind. Escolha outro pote para brigar.",b1:"Ele larga as mesmas mãos para as duas apostas. Então use a mais barata.",b2:"A aposta grande faz o par fraco largar. É isso que paga a diferença de preço."}[b];log.push([i,t,b,(best[0][1]-best[1][1]).toFixed(1)])}
 if(t==="D"){const paga=r.call>r.fold;g=Object.entries(r.grupos).filter(x=>x[1]).map(([k,v])=>[ROT[k],"all-in",v]);
  ctx=`${hist} ${o.de||vill==="SB"?"Ele deu all-in direto no flop":"Você deu check, e ele deu all-in"}. As mãos dele estão na tabela.`;q=`Faltam ${br(r.r)} bb para você pagar. Call ou fold?`;val={"Foldar":r.fold,"Pagar":r.call};
  const e=pc(r.e),ni=pc(r.ni),nc=pc(r.nc);
  ops=paga?[[`Pagar: tenho ${e} e o ICM pede ${ni}`,1,`Vale ${us(r.call)}, contra ${us(r.fold)} do fold.`],[`Pagar: o preço em fichas pede ${nc}, e isso basta`,0,`A jogada é essa, mas a conta não: quem manda na mesa final é o ICM, ${ni}.`],[`Foldar: ICM manda largar todo projeto`,0,`Projeto grande tem ${e}. Passa do que o ICM pede.`],[`Foldar: tenho ${e} e o ICM pede ${pc(Math.min(.9,r.ni+.15))}`,0,`O ICM pede ${ni}, não ${pc(Math.min(.9,r.ni+.15))}.`],[`Foldar: sem par, nunca pago all-in`,0,`O que conta é a equidade contra o range dele: ${e}.`]]
   :[[`Foldar: tenho ${e} e o ICM pede ${ni}`,1,`Vale ${us(r.fold)}, contra ${us(r.call)} do call.`],[`Pagar: o preço em fichas pede ${nc} e tenho ${e}`,0,`Em fichas seria call. Em prêmio, o ICM pede ${ni}.`],[`Pagar: ele é agressor, está blefando`,0,`Mesmo contando os blefes dele, você tem ${e}. Falta para ${ni}.`],[`Foldar: tenho menos que os ${nc} do preço`,0,`A jogada é essa, mas a conta não: ${e} passa de ${nc}. Quem manda largar é o ICM.`],[`Pagar: ${r.e>.5?"sou favorito":"está perto de 50%"}, é a hora de dobrar`,0,`Dobrar as fichas não dobra o prêmio. O ICM pede ${ni}.`]];
  w=paga?`Aqui a sua equidade passa até do preço mais caro, o do ICM.`:`É a armadilha da mesa final: o call que ganha fichas e perde dinheiro. Contra o agressor, prefira ser quem aposta, não quem paga.`;log.push([i,t,paga?"call":"fold",Math.abs(r.call-r.fold).toFixed(1)])}
 const vb=o.st[1]+(t==="D"?0:0);const nomes=["Você",`Agressor (${vill})`,...o.st.slice(2).map((_,k)=>`Jogador ${k+3}`)];
 Q.push({t:`${h.map(x=>x.slice(0,-1)).join("")} no ${nomeb(o.b)}`,c:ctx,h,b:o.b,p:eu,pot:br(o.pot),s:nomes.map((x,k)=>[x,br(o.st[k])]),pr:P,g,q,o:ops,w,v:Object.entries(val).map(([a,b])=>[a,Math.round(b)])});}
console.log(log.map(x=>x.join(" ")).join("\n"));
for(const q of Q)if(q.o.filter(x=>x[1]).length!==1||q.o.length!==5)throw q.t;
const ex=A(X[0][1]),ex2=A({...X[0][1],st:[24,58,38,4]});console.log("aula",ex.nc,ex.nj,ex.np,ex.F,"curto",ex2.nj,ex2.np);
const ex5=icm([24,58,22,20],PAY[4]);
fs.writeFileSync("q.json",JSON.stringify(Q));
