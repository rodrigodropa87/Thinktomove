const {chromium}=require('playwright'),fs=require('fs');const FPS=15,SO=process.argv[2]==='ver';
const Q=[
{m:'f015-kqs-btn-3bet-100',n:'Mão 1 · Cash 100 bb, pote de 3-bet',q:[{i:0,p:'Você deu 3-bet no BTN e o CO pagou. Pote de 17,5 bb e ele deu check. E agora?',e:'Aposta de 1/4 do pote só precisa dar certo <b>20%</b> das vezes. Ele folda <b>31%</b> do range na hora.',c:['A conta','4,5 ÷ (17,5 + 4,5) = 20%']}]},
{m:'p012-j4o-sb-bolha-icm',n:'Mão 2 · Bolha: restam 4, 3 ganham prêmio',q:[{i:0,p:'Você tem 50 bb e o BB tem 16 bb. Ele só paga com 88+, ATs+ e AQ+. O que fazer com J4?',e:'A carta quase não importa. Quem decide é o medo dele de cair na bolha: ele folda <b>94%</b> das vezes.',c:['A conta em prêmio (ICM)','All-in 43,2% × fold 42,9%']}]},
{m:'f016-k8s-co-limp-4way',n:'Mão 3 · Cash 100 bb, 4 jogadores no flop',q:[{i:0,p:'Aposta de 3 bb, raise para 11 bb e você tem top pair com kicker 8. E agora?',e:'Aposta e raise num pote com 4 jogadores é força. Contra os dois ranges, sobra só <b>13%</b> de equidade.',c:['A conta','11 ÷ 29,5 = 37% para pagar. Você tem 13%']}]},
{m:'cl-4868-270',n:'Mão 4 · Cash 2/4, mão real de mesa',q:[{i:1,p:'O BB pagou o seu raise no turn e agora aposta 18,5 bb no river. Pote de 45,7 bb. Call ou fold?',e:'Foldei e perdi ponto. O melhor era <b class=g>pagar</b>: precisa ganhar só <b>22%</b>, e o A6 ganha de metade das mãos que chegam aqui.',c:['O placar','Ganha de 79 combos, perde de 79'],e2:'Na mesa, o call foi feito e o BB mostrou <b>J♥9♣</b>. O par de ás ganhou.',c2:['A lição','Contra 40% do pote, faça a conta antes de foldar.']}]},
{m:'av02-87s-limp-4way',n:'Mão 5 · Cash 100 bb, 4 jogadores no flop',q:[
{i:0,p:'Flush draw e sequência aberta no flop. Quantos outs você tem?',e:'São <b>9</b> espadas e mais <b>6</b> cartas de sequência que não são de espadas.',c:['A conta','9 + 6 = 15 outs']},
{i:0,p:'Turn K♥. O LJ aposta 7 bb num pote de 13,5 bb. Você tem uns 31% de equidade. Call ou fold?',e:'O preço é bom: o call pede menos equidade do que o projeto tem.',c:['A conta','7 ÷ 27,5 = 25,5%. Você tem 31%']},
{i:0,p:'O projeto não veio. Se você blefar 20 bb num pote de 27,5 bb, quantas vezes ele precisa foldar?',e:'Blefe também é conta: aposta dividida pelo pote mais a aposta.',c:['A conta','20 ÷ (27,5 + 20) = 42%']}]}];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.route('**/*',r=>r.request().url().startsWith('http://localhost')?r.continue():r.abort());await p.clock.install();await p.goto('http://localhost:8765/_palco.html');
let n=0,caps=[];const snap=async t=>{const f=`f/${String(n++).padStart(5,'0')}.jpg`;await p.screenshot({path:f,type:'jpeg',quality:93});caps.push([f,t]);};
const run=async s=>{const k=Math.round(s*FPS);for(let i=0;i<k;i++){await p.clock.runFor(1000/FPS);await snap(1/FPS);}};
const parado=async s=>{await p.waitForTimeout(350);await snap(s);};
const C=h=>p.evaluate(h=>{c.innerHTML=h},h),bar=(k,a)=>p.evaluate(([k,a])=>{ba.innerHTML=[1,1,1,0,1,1,1].map((v,j)=>`<i class="${j<k?(v?'g':'r'):j===k&&a?'a':''}"></i>`).join('')},[k,a]);
const full=async(h,s)=>{await p.evaluate(h=>{full.style.display='flex';full.innerHTML=h},h);await parado(s);await p.evaluate(()=>full.style.display='none');};
await full('<h1>Eu fiz a prova<br>da <span class=y>ThinktoMove</span></h1><p>7 perguntas. Um erro.<br>Veja os acertos, o erro e a conta de cada decisão.</p>',5.5);
await full('<h1 style="font-size:88px">Como funciona</h1><p><b class=y>1.</b> A mão roda na mesa, ação por ação.<br><b class=y>2.</b> Ela para na decisão e você responde.<br><b class=y>3.</b> O site mostra os pontos e o porquê.</p><p>Pause o vídeo e responda junto.</p>',8);
let g=0;for(const H of Q){
 await p.evaluate(m=>{fr.innerHTML='<iframe src="/maos/mao.html?m='+m+'&v=1.15"></iframe>'},H.m);await p.waitForTimeout(1200);const f=p.frames().find(x=>x.url().includes(H.m));
 await f.addStyleTag({content:'#res,#quiz,#q,#cbx,#log{opacity:0!important}'});
 const J=JSON.parse(fs.readFileSync(`/home/claude/site/maos/${H.m}.json`)),PQ=J.perguntas?.length?J.perguntas:[J];
 const limpa=()=>f.evaluate(N=>{const w=document.createTreeWalker(document.body,4);let t;while(t=w.nextNode())if(N.some(x=>x&&t.nodeValue.includes(x))&&t.parentElement.tagName!=='SCRIPT')t.nodeValue='';},Object.values(J.nicks||{}));
 for(const [qi,q] of H.q.entries()){await bar(g,1);
  let last='';for(let s=0;s<60*FPS;s++){await limpa();const r=await f.evaluate(()=>[document.getElementById('quiz').classList.contains('on'),(document.getElementById('log')||{}).innerText||'',scrollY]);
   if(r[0])break;const L=r[1].trim();if(L!==last){last=L;await C(`<div class=k>${H.n}</div><div class=t>Acompanhe a mão</div><div class=cx><small>Agora</small><div>${L.replace(/🤔/,'')}</div></div>`);}
   await p.clock.runFor(1000/FPS);await snap(1/FPS);}
  await f.evaluate(()=>scrollTo(0,0));
  const G0=[[1,0,3,2],[2,1,0],[3,1,0,2],[1,2,0],[2,0,1],[1,0],[3,1,0,2]][g],O=G0.map(j=>PQ[qi].opcoes[j]),meu=G0.indexOf(q.i),best=Math.max(...O.map(o=>o[1])),ok=O[meu][1]===best;
  const ops=(sel)=>O.map((o,j)=>`<div style="border-radius:18px;padding:20px 28px;margin-top:16px;font-size:40px;font-weight:700;border:3px solid ${sel&&j===meu?(ok?'#3ddc84':'#ff5c74'):sel&&o[1]===best?'#3ddc84':'rgba(176,38,255,.55)'};background:${sel&&j===meu?(ok?'rgba(61,220,132,.2)':'rgba(255,92,116,.2)'):'rgba(176,38,255,.1)'};${sel&&j!==meu&&o[1]!==best?'opacity:.4':''}">${'ABCD'[j]}. ${o[0]}${sel?`<span style="float:right">${o[1]} pts</span>`:''}</div>`).join('');
  const cab=`<div class=k>${H.n}</div><div class=t style="font-size:46px;line-height:1.2">${q.p}</div>`;
  for(let s=8;s>0;s--){await C(cab+ops(0)+`<div class="b y" style="margin-top:26px;font-weight:800">Pause e responda · ${s}</div>`);await parado(1);}
  await C(cab+ops(1)+`<div style="font-size:52px;font-weight:900;margin-top:28px" class=${ok?'g':'r'}>${ok?'Acertei':'Errei'}: ${O[meu][1]} de ${best} pontos</div>`);await bar(g+1,0);await parado(3);
  const ex=(e,c)=>C(`<div class=k>${H.n}</div><div class="t ${ok?'g':'r'}">${ok?'Acertei':'Errei'}: ${O[meu][0]}</div><div class=b style="font-size:52px">${e}</div><div class=cx><small>${c[0]}</small><div>${c[1]}</div></div>`);
  await ex(q.e,q.c);await parado(q.e2?10:8.5);if(q.e2){await ex(q.e2,q.c2);await parado(8);}
  g++;await f.evaluate(i=>document.querySelector(`.op[data-i="${i}"]`).click(),q.i);await p.waitForTimeout(200);
  if(qi<H.q.length-1)await f.evaluate(()=>{document.getElementById('seg').click();scrollTo(0,0)});}
}
await full('<h1>92% na prova</h1><p>6 acertos, 1 erro, e o erro ficou guardado no meu caderno para eu refazer.</p>',6);
await full('<h1>E você,<br><span class=y>faria quanto?</span></h1><p>Faça a prova da semana de graça:</p><p style="font-size:84px;font-weight:900;color:#e6ff00;margin-top:10px">thinktomove.com.br</p><p style="font-size:34px">Só para maiores de 18 anos.</p>',8);
fs.writeFileSync('l.txt',caps.map(([f,t])=>`file '${f}'\nduration ${t.toFixed(5)}`).join('\n')+`\nfile '${caps.at(-1)[0]}'\n`);console.log(n,caps.reduce((a,x)=>a+x[1],0));await b.close()})()
