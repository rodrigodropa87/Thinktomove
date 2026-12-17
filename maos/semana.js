/* Prova da semana: troca sozinha toda segunda, 0h de Brasília. 2 médias, 2 difíceis e 1 avançada. */
(()=>{const DIA=864e5,INI=Date.UTC(2026,11,14,3),W=Math.max(0,Math.floor((Date.now()-INI)/(7*DIA)));
const seg=INI+W*7*DIA,f=t=>{const d=new Date(t-3*36e5);return d.getUTCDate()+"/"+(d.getUTCMonth()+1);};
/* Só entram mãos publicadas antes da segunda-feira: assim a prova não muda no meio da semana */
const corte=W?new Date(seg-3*36e5).toISOString().slice(0,10):"2026-12-18"; /* a 1ª edição começou no dia 17 */
window.SEMANA={w:W,id:9001+W,nome:"Prova da semana · "+f(seg)+" a "+f(seg+6*DIA),
 escolhe(L,fora){const P=n=>L.filter(m=>m.nivel===n&&m.rua!=="Mão famosa"&&m.data<corte&&!fora.has(m.id)),
  pega=(n,q)=>{const p=P(n);return p.length<q?[]:Array.from({length:q},(_,i)=>p[(W*q+i)%p.length]);};
  const M=pega("Médio",2),D=pega("Difícil",2),A=pega("Avançado",1);return [M[0],D[0],M[1],D[1],A[0]].filter(Boolean);}};})();
