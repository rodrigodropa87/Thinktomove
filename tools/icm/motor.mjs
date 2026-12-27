import {forca,grupo,monta,faixa} from "/home/claude/thinktomove/supabase/functions/tm-prova-mod/gera.js";
const RK="23456789TJQKA",NP="♠♥♦♣";export const C=s=>{const n=s.slice(-1),r=s.slice(0,-1).replace("10","T");return RK.indexOf(r)*4+NP.indexOf(n)};
export function icm(st,pay){const tot=st.reduce((a,b)=>a+b,0),ev=st.map(()=>0);const rec=(viv,k,p)=>{if(k>=pay.length||!viv.length)return;const T=viv.reduce((a,i)=>a+st[i],0);if(T<=0){for(const i of viv)ev[i]+=p*pay.slice(k,k+viv.length).reduce((a,b)=>a+b,0)/viv.length;return}for(const i of viv){if(st[i]<=0)continue;const q=p*st[i]/T;ev[i]+=q*pay[k];rec(viv.filter(j=>j!==i),k+1,q)}};rec(st.map((_,i)=>i),0,1);
 // quem tem zero fichas fica com o ultimo premio em disputa
 const z=st.map((s,i)=>s<=0?i:-1).filter(i=>i>=0);if(z.length){const e2=icm(st.filter(s=>s>0),pay.slice(0,st.length-z.length));let k=0;return st.map(s=>s>0?e2[k++]:pay.slice(st.length-z.length,st.length).reduce((a,b)=>a+(b||0),0)/z.length)}return ev}
export function eq(h,b,V){let w=0,t=0;for(const c of V){const mort=new Set([...h,...b,c[0],c[1]]),D=[];for(let x=0;x<52;x++)if(!mort.has(x))D.push(x);const f=5-b.length;const ver=x=>{const B=[...b,...x],a=forca([...h,...B]),z=forca([c[0],c[1],...B]);w+=a>z?1:a===z?.5:0;t++};if(!f)ver([]);else if(f===1)for(const x of D)ver([x]);else for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++)ver([D[i],D[j]])}return w/t}
export const G=(c,b)=>grupo(c,b);
export {monta,faixa};
