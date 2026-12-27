import {C,icm,eq,G,monta,faixa} from "./motor.mjs";import fs from "fs";
// premios em % do total, mesa final
const PAY={6:[30,21,16,13,11,9],5:[32,23,18,15,12],4:[36,27,20,17],3:[45,32,23]};
const f1=x=>(Math.round(x*10)/10).toString().replace(".",",");
const S=[];
/* s = fichas atras (depois das apostas ja feitas). pot inclui a aposta dele. b = o que falta pagar. */
function resp(o){const h=o.h.map(C),b=o.b.map(C),pay=PAY[o.st.length],V=monta(o.vr,[...h,...b]),ap=V.filter(c=>o.aposta==="tudo"||o.aposta(G(c,b))),pg=ap.filter(c=>o.paga.includes(G(c,b)));
 const F=1-pg.length/ap.length,e=eq(h,b,pg),I=(dh,dv)=>{const s=[...o.st];s[0]+=dh;s[1]+=dv;return icm(s,pay)[0]};
 const eff=Math.min(o.st[0],o.st[1]+0+0),big=Math.min(o.st[0],o.st[1]+o.bet); // hero total no all-in
 const base=I(0,o.pot),win=I(o.pot,0);
 // all-in: arrisca ri; ele paga mais ri-bet
 const ri=Math.min(o.st[0],o.st[1]+o.bet),W=I(o.pot+ri-o.bet,-(ri-o.bet)),L=I(-ri,o.pot+ri);
 const jam=F*win+(1-F)*(e*W+(1-e)*L);
 const fic=F*o.pot+(1-F)*(e*(o.pot+ri-o.bet)-(1-e)*ri);
 const need=(base-(e*W+(1-e)*L))/(win-(e*W+(1-e)*L)),needC=(0-(e*(o.pot+ri-o.bet)-(1-e)*ri))/(o.pot-(e*(o.pot+ri-o.bet)-(1-e)*ri));
 // aumento pequeno: larga se ele voltar all-in
 const pq=o.peq,LP=I(-pq,o.pot+pq),peq=F*win+(1-F)*LP,needP=(base-LP)/(win-LP);
 // pagar: ele atira de novo t; ai o hero larga. Senao, leva o pote no turn
 const t=o.turn,WC=I(o.pot,0),LC=I(-o.bet,o.pot+o.bet),call=(1-t)*WC+t*LC;
 return{F,e,base,win,jam,peq,call,need,needC,needP,fic,ri,ap:ap.length,pg:pg.length,V:V.length,L,W}}
export {resp,PAY,f1};
const TX="22+".length;
const AB={BTN:faixa("BTN","abriu","BB"),CO:faixa("CO","abriu","BB"),HJ:faixa("HJ","abriu","BB"),SB:faixa("SB","abriu","BB")};
const alt=["alto","forte"],altp=["alto","forte","proj"],par=["fraco","alto","forte","proj"];
if(process.argv[1].endsWith("cen.mjs")){const T=[
 ["1 BB x BTN chipleader, sem curto",{h:["Q♥","J♥"],b:["8♠","5♥","2♦"],st:[24,58,22,20],vr:AB.BTN,aposta:"tudo",paga:altp,pot:5.3+1.8,bet:1.8,peq:6,turn:.6}],
 ["2 igual com curto 4bb",{h:["Q♥","J♥"],b:["8♠","5♥","2♦"],st:[24,58,38,4],vr:AB.BTN,aposta:"tudo",paga:altp,pot:7.1,bet:1.8,peq:6,turn:.6}],
 ["3 BB medio x CO, 6 left",{h:["K♦","10♦"],b:["7♣","6♠","3♦"],st:[17,45,30,20,12,6],vr:AB.CO,aposta:"tudo",paga:alt,pot:7,bet:1.7,peq:5,turn:.7}],
 ["4 board seco A",{h:["10♠","9♠"],b:["A♦","7♣","2♠"],st:[26,50,30,14],vr:AB.BTN,aposta:"tudo",paga:alt,pot:7,bet:1.7,peq:5,turn:.7}],
 ["5 hero cobre",{h:["J♠","10♠"],b:["9♦","4♣","2♠"],st:[52,20,25,15,8],vr:AB.CO,aposta:"tudo",paga:altp,pot:7,bet:1.8,peq:5.5,turn:.6}],
];for(const[n,o]of T){const r=resp(o);console.log(n,"F",r.F.toFixed(2),"eq",r.e.toFixed(2),"fold",r.base.toFixed(2),"call",r.call.toFixed(2),"peq",r.peq.toFixed(2),"jam",r.jam.toFixed(2),"need",r.need.toFixed(2),"needChip",r.needC.toFixed(2),"needP",r.needP.toFixed(2),"fichas",r.fic.toFixed(1))}
 console.log(icm([50,30,20],[50,30,20]))}
