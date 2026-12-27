import {C,icm,eq,G,monta,faixa} from "./motor.mjs";import {PAY} from "./cen.mjs";
const AB=p=>faixa(p,"abriu","BB"),DF=p=>faixa("BB","pagou",p);
const g=o=>{const h=o.h.map(C),b=o.b.map(C),pay=PAY[o.st.length],V=monta(o.vr,[...h,...b]);return{h,b,pay,V}};
export const I=(o,dh,dv)=>{const s=[...o.st];s[0]+=dh;s[1]+=dv;return 10*icm(s.map(x=>Math.max(0,x)),PAY[o.st.length])[0]};
export function A(o){const{h,b,V}=g(o),ap=V.filter(c=>o.ap.includes(G(c,b))||(o.parte&&false)),pg=ap.filter(c=>o.pg.includes(G(c,b))),F=1-pg.length/ap.length,e=pg.length?eq(h,b,pg):0,base=I(o,0,o.pot),win=I(o,o.pot,0),ri=Math.min(o.st[0],o.st[1]+o.bet),W=I(o,o.pot+ri-o.bet,-(ri-o.bet)),L=I(o,-ri,o.pot+ri),K=e*W+(1-e)*L,LP=I(o,-o.peq,o.pot+o.peq),LC=I(o,-o.bet,o.pot+o.bet);
 const kf=e*(o.pot+ri-o.bet)-(1-e)*ri;return{F,e,ri,ap:ap.length,pg:pg.length,fold:base,jam:F*win+(1-F)*K,peq:F*win+(1-F)*LP,call:(1-o.t)*win+o.t*LC,nj:(base-K)/(win-K),nc:-kf/(o.pot-kf),np:(base-LP)/(win-LP),fic:F*o.pot+(1-F)*kf,ev:{win,W,L,LP,LC}}}
/* hero abriu, errou, vilao deu check: apostar pequeno, grande, check (ele ataca o turn t e o hero larga) */
export function B(o){const{h,b,V}=g(o),n=k=>V.filter(c=>k.includes(G(c,b))).length/V.length,F1=n(o.l1),F2=n(o.l2),win=I(o,o.pot,0),L1=I(o,-o.b1,o.pot+o.b1),L2=I(o,-o.b2,o.pot+o.b2),base=I(o,0,o.pot);
 const r=Math.min(o.st[0],o.st[1]);return{F1,F2,n:V.length,check:(1-o.t)*win+o.t*base,b1:F1*win+(1-F1)*L1,b2:F2*win+(1-F2)*L2,fold:base,n1:(base-L1)/(win-L1),n2:(base-L2)/(win-L2)}}
/* all-in dele: pagar ou largar */
export function D(o){const{h,b,V}=g(o),ap=V.filter(c=>o.ap.includes(G(c,b))),e=eq(h,b,ap),r=Math.min(o.st[0],o.bet),base=I(o,0,o.pot),W=I(o,o.pot,0),L=I(o,-r,o.pot+r);return{e,n:ap.length,r,fold:base,call:e*W+(1-e)*L,ni:(base-L)/(W-L),nc:r/(o.pot+r),grupos:Object.fromEntries(["nada","proj","fraco","alto","forte"].map(k=>[k,ap.filter(c=>G(c,b)===k).length]))}}
const c=s=>s.split(" ");
export const N=["nada","proj","fraco","alto","forte"];
export const L=[
// tipo A: resposta a aposta dele
["A",{h:c("Q♥ J♥"),b:c("8♠ 5♥ 2♦"),st:[24,58,22,20],v:"BTN",ap:N,pg:["alto","forte","proj"],pot:7.8,bet:1.9,peq:6,t:.6}],
["A",{h:c("Q♠ 10♠"),b:c("K♦ 7♠ 3♣"),st:[14,48,30,25,3],v:"BTN",ap:N,pg:["fraco","alto","forte","proj"],pot:7.8,bet:1.9,peq:5.5,t:.75}],
["A",{h:c("10♦ 9♦"),b:c("A♠ 6♦ 2♣"),st:[31,44,18,12,9],v:"CO",ap:N,pg:["alto","forte"],pot:7.8,bet:1.9,peq:6,t:.8}],
["A",{h:c("J♣ 10♣"),b:c("9♣ 5♦ 2♠"),st:[16,60,24,20],v:"SB",ap:N,pg:["alto","forte"],pot:6,bet:2,peq:5.5,t:.6}],
["A",{h:c("K♥ 9♥"),b:c("7♠ 6♥ 3♣"),st:[11,42,30,24,18],v:"BTN",ap:N,pg:["alto","forte"],pot:7.8,bet:1.9,peq:5.5,t:.65}],
["A",{h:c("A♦ 4♦"),b:c("J♠ 9♣ 8♠"),st:[27,55,16,14,6,3],v:"HJ",ap:N,pg:["fraco","alto","forte","proj"],pot:8,bet:2,peq:6.5,t:.8}],
["A",{h:c("A♣ 3♣"),b:c("K♠ 8♦ 4♣"),st:[22,38,35,20],v:"BTN",ap:N,pg:["alto","forte"],pot:7.8,bet:1.9,peq:5.5,t:.3}],
["A",{h:c("Q♦ 9♦"),b:c("6♠ 6♦ 2♥"),st:[19,33,28],v:"BTN",ap:N,pg:["fraco","alto","forte"],pot:6.5,bet:1.8,peq:5,t:.3}],
["A",{h:c("7♥ 6♥"),b:c("5♥ 4♣ K♥"),st:[13,40,20,15],v:"CO",ap:N,pg:["alto","forte"],pot:7.8,bet:1.9,peq:5.5,t:.7}],
["A",{h:c("J♥ 10♥"),b:c("9♥ 8♣ 2♥"),st:[15,35,25],v:"BTN",ap:N,pg:["alto","forte"],pot:7.8,bet:1.9,peq:5.5,t:.7}],
["A",{h:c("K♣ Q♠"),b:c("10♦ 7♣ 4♥"),st:[45,17,22,16],v:"CO",ap:N,pg:["alto","forte","proj"],pot:7.8,bet:1.9,peq:5.5,t:.6}],
["A",{h:c("9♠ 8♠"),b:c("K♦ Q♣ 4♠"),st:[20,52,9,5,2],v:"HJ",ap:N,pg:["fraco","alto","forte","proj"],pot:7.8,bet:1.9,peq:5.5,t:.8}],
// ele da check-raise na sua aposta
["A",{h:c("A♠ K♦"),b:c("8♣ 6♦ 2♥"),st:[33,30,20,12],v:"BB",de:"CO",ap:["nada","proj","forte"],pg:["forte"],pot:14,bet:4.2,peq:13,t:.85}],
["A",{h:c("K♠ J♠"),b:c("A♥ 7♣ 3♦"),st:[36,28,15,10,6],v:"BB",de:"BTN",ap:["nada","proj","alto","forte"],pg:["alto","forte"],pot:14,bet:4.2,peq:12.5,t:.7}],
["A",{h:c("A♣ Q♣"),b:c("9♦ 7♦ 6♠"),st:[21,41,30,24],v:"BB",de:"CO",ap:["nada","proj","forte"],pg:["proj","forte"],pot:14,bet:4.2,peq:12.5,t:.8}],
// voce abriu e errou
["B",{h:c("A♦ Q♠"),b:c("K♥ 8♣ 3♦"),st:[29,34,22,15],v:"BB",de:"CO",l1:["nada"],l2:["nada","fraco"],pot:5.9,b1:1.9,b2:4.5,t:.75}],
["B",{h:c("K♦ Q♦"),b:c("9♠ 8♠ 7♥"),st:[25,46,14,8,4],v:"BB",de:"CO",l1:["nada"],l2:["nada"],pot:5.9,b1:2,b2:4.5,t:.6}],
["B",{h:c("A♥ 10♥"),b:c("K♠ Q♦ 5♣"),st:[40,22,18],v:"BB",de:"BTN",l1:["nada"],l2:["nada","fraco"],pot:5.9,b1:1.9,b2:4.5,t:.8}],
["B",{h:c("J♠ 10♦"),b:c("A♣ 5♥ 5♦"),st:[23,50,26,11],v:"BB",de:"BTN",l1:["nada"],l2:["nada","fraco"],pot:5.9,b1:1.9,b2:4.5,t:.9}],
["B",{h:c("K♣ J♦"),b:c("7♠ 5♠ 4♥"),st:[18,39,20,13,5],v:"BB",de:"CO",l1:["nada"],l2:["nada"],pot:5.9,b1:2,b2:4.5,t:.5}],
// all-in dele
["D",{h:c("A♠ K♠"),b:c("Q♠ 7♠ 2♦"),st:[20,45,24,18,3],v:"BB",de:"CO",ap:["proj","alto","forte"],pot:28,bet:20}],
["D",{h:c("J♦ 10♦"),b:c("9♦ 8♠ 3♦"),st:[17,40,30],v:"BTN",ap:["proj","alto","forte"],pot:25,bet:17}],
["D",{h:c("A♥ K♣"),b:c("10♠ 6♦ 4♣"),st:[14,50,16,12],v:"SB",ap:["nada","proj","fraco","alto","forte"],pot:20,bet:14}],
["D",{h:c("A♣ 5♣"),b:c("K♣ 9♣ 4♦"),st:[26,44,10,6,4,3],v:"BTN",ap:["alto","forte"],pot:33,bet:26}],
["D",{h:c("Q♥ J♠"),b:c("10♥ 9♣ 4♠"),st:[12,30,22],v:"BTN",ap:["nada","proj","fraco","alto","forte"],pot:20,bet:12}],
["D",{h:c("K♥ Q♥"),b:c("A♥ 8♥ 3♠"),st:[35,16,22,20],v:"BB",de:"CO",ap:["proj","fraco","alto","forte"],pot:24,bet:16}],
];
for(const[t,o]of L){o.vr=o.v==="BB"?DF(o.de):AB(o.v)}
if(process.argv[2]==="v")L.forEach(([t,o],i)=>{const r={A,B,D}[t](o),k={A:["fold","call","peq","jam"],B:["check","b1","b2"],D:["fold","call"]}[t],s=k.map(x=>[x,r[x]]).sort((a,b)=>b[1]-a[1]);console.log(i,t,o.h.join(""),"|",o.b.join(" "),o.v,o.st.join("/"),"=>",s.map(x=>x[0]+" "+x[1].toFixed(1)).join("  "),"|",Object.entries(r).filter(([x])=>!k.includes(x)&&x!=="ev"&&x!=="grupos").map(([x,y])=>x+" "+(+y).toFixed(2)).join(" "),r.grupos?JSON.stringify(r.grupos):"")})
