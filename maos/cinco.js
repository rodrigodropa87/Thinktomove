/* Cinco opções por pergunta: jogada + conta. Uma está certa. As outras trazem um erro comum de equidade, preço ou EV.
   Só mexe no que tem número para conferir; o resto volta como estava. Feedback: a conta certa e onde a pegadinha errou. */
const num = (s) => +String(s).replace("−", "-").replace(",", "."), D = "(-?\\d+(?:,\\d+)?)";
const br = (v) => { const r = Math.round(v * 10) / 10; return String(Object.is(r, -0) ? 0 : r).replace(".", ","); }, sg = (v) => (v > 0.04 ? "+" : "") + br(v);
const pega = (s, r) => { const m = String(s).match(new RegExp(r.replace(/#/g, D))); return m ? m.slice(1).map(num) : null; };
const limpa = (s) => String(s || "").replace(/^Certo\. /, "").replace(/ E a outra opção, “[\s\S]*$/, "");
const MEIO = 5; /* jogada certa pelo motivo errado */
const combosDe = (L) => L.reduce((n, h) => n + (h.length === 2 ? 6 : h[2] === "s" ? 4 : 12), 0), pctMaos = (L) => Math.max(1, Math.round(100 * combosDe(L) / 1326));

const junta = (j, m) => j.includes(":") ? `${j}. ${m[0].toUpperCase()}${m.slice(1)}` : `${j}: ${m}`;

function monta(certa, erradas, O) {
  const T = new Set([certa[0]]), R = [];
  for (const e of erradas) { if (!e || T.has(e[0]) || R.length === 4) continue; T.add(e[0]); R.push(e); }
  if (R.length < 4) return null;
  const pos = O.map((o) => o[0]), ord = (x) => pos.findIndex((p) => x[0].startsWith(p));
  return [[certa[0], 10, "Certo. " + certa[1], certa[2] || certa[0].replace(/^[^:]+: /, "")], ...R].sort((a, b) => ord(a) - ord(b));
}

function opcoes5(q, prox, mao) {
  const O = q.opcoes; if (!O || O.length > 4 || O.length < 2) return null;
  const tx = q.pergunta + "\n" + (q.detalhe || ""), iB = O.findIndex((o) => o[1] === 10); if (iB < 0) return null;
  const B = O[iB], acha = (r) => O.find((o) => r.test(o[0])), F = acha(/^Foldar$/), P = acha(/^Pagar/), K = acha(/^Dar check$/), base = limpa(B[2]);
  const pote = (pega(tx, "Pote de # bb") || [])[0];
  /* err: opção errada. o = jogada, motivo, por que está errada. Jogada certa com motivo errado vale 5 */
  const err = (o, motivo, pq) => o && [junta(o[0], motivo), o === B ? MEIO : Math.min(o[1], 9), o === B ? `A jogada é essa, mas a conta não. ${pq}` : pq, motivo];
  const ok = (motivo, extra) => [junta(B[0], motivo), base + (extra ? " " + extra : ""), motivo];

  /* 1. All-in ou fold */
  const A = acha(/^All-in de/);
  if (F && A && O.length === 2) {
    const m = pega(A[2] + " " + F[2], "largam #% das vezes, e você leva # bb sem mostrar\\. Quando alguém paga, você ganha #% das vezes\\. Resultado médio: \\+?# bb"); if (!m) return null;
    const [f, p, g, ev] = m, S = pega(A[0], "de # bb")[0], pago = f < 100 ? (ev - f / 100 * p) / (1 - f / 100) : 0, puro = Math.round(100 * S / (S + p)), so = f / 100 * p;
    const conta = `Largam ${f}%, você leva ${br(p)} bb. Pagam ${100 - f}%, e aí o resultado médio é ${sg(pago)} bb. Juntando os dois: ${sg(ev)} bb.`;
    const metade = g < 50, foldEq = pago < -0.05 && f > 0;
    if (B === A) return monta(ok(`largam ${f}% e, pago, ganho ${g}%. EV de ${sg(ev)} bb`, conta), [
      foldEq && err(F, `quando pagam, perco ${br(-pago)} bb em média`, `Você esqueceu os ${f}% das vezes em que todos largam.`),
      puro > f && err(F, `largam ${f}% e eu precisava de ${puro}%`, `Precisar de ${puro}% só vale para quem nunca ganha quando pagam. Você ainda ganha ${g}%.`),
      metade ? err(A, `quando pagam, ganho mais de 50%`, `Pago, você ganha ${g}%. O lucro vem de somar isso com as vezes em que largam.`) : err(A, `só dá lucro porque todos largam`, `Mesmo pago, você ganha ${g}% das vezes.`),
      metade && err(F, `pago, ganho só ${g}%, e all-in pede 50%`, `All-in não pede 50% quando os outros também podem largar.`),
      err(F, `EV do all-in é ${sg(-Math.max(ev, .2))} bb`, `O sinal está trocado.`),
      err(A, `EV de ${sg(so)} bb, ${f}% de ${br(p)} bb`, `Isso conta só as vezes em que largam. Falta somar quando pagam.`)], O);
    return monta(ok(`largam ${f}% e, pago, ganho ${g}%. EV do all-in de ${sg(ev)} bb`, conta), [
      so > .05 && err(A, `EV de ${sg(so)} bb, ${f}% de ${br(p)} bb`, `Isso conta só as vezes em que largam. Falta tirar o que você perde quando pagam.`),
      metade ? err(F, `pago, ganho ${g}%, e all-in pede 50%`, `All-in não pede 50%: conta também o quanto eles largam. Aqui a soma dos dois ainda dá prejuízo.`) : err(F, `quando pagam, ganho menos da metade`, `Pago, você ganha ${g}%.`),
      err(A, `pago, ganho ${g}%, e as fichas do pote cobrem o resto`, `Elas não cobrem: quando pagam, o resultado médio é ${sg(pago)} bb.`),
      err(A, `EV de ${sg(Math.max(-ev, .2))} bb`, `O sinal está trocado.`),
      err(F, `ninguém larga, então não há lucro sem mostrar`, `Todos largam ${f}% das vezes.`)], O);
  }

  /* 2. Pagar, largar ou aumentar depois de uma aposta */
  const X = acha(/^(Aumentar|All-in)/);
  if (F && P && !K) {
    const t = [P[2], F[2], B[2]].join(" "); let e, n, ev, extra, m;
    if ((m = pega(t, "Você ganha de # em # mãos \\(#%\\)\\. Para pagar, precisa de #%\\. Resultado médio: \\+?# bb"))) [, , e, n, ev] = m;
    else if ((m = pega(t, "equidade contra esse range e precisa de #%"))) { n = m[0]; e = (pega(t, "cerca de #% de equidade") || [])[0]; }
    else if ((m = pega(t, "equidade contra esse range é #% e você precisa de #%"))) [e, n] = m;
    else if ((m = pega(t, "Você ganha #% das vezes e precisa de #%\\. Resultado médio: \\+?# bb"))) [e, n, ev] = m;
    else if ((m = pega(t, "Você ganha #% das vezes\\. Em #% das vezes, ganha ainda mais # bb\\. Resultado médio: \\+?# bb"))) { [e, , , ev] = m; extra = [m[1], m[2]]; }
    const ap = (pega(tx, "aposta # bb") || pega(t, "paga # bb para") || [])[0], fim = (pega(t, "pote final de T?# bb") || [])[0], p = fim ? fim - 2 * ap : pote;
    if (e === undefined || !ap) { if (n === undefined || e === undefined) return prefl(); }
    if (n === undefined && p) n = Math.round(100 * ap / (p + 2 * ap));
    if (n === undefined || e === undefined || e > 100) return null;
    const cheio = fim ? fim : p !== undefined ? p + 2 * ap : 0, preco = cheio && ap ? `Preço: ${br(ap)} ÷ ${br(cheio)} (o pote já com a aposta dele e o seu call) = ${n}%.` : `O preço certo é ${n}%.`;
    const cru = fim ? Math.round(100 * ap / (fim - ap)) : p ? Math.round(100 * ap / p) : 0, nomeCru = fim ? "sem somar o seu call no pote" : "sem somar a aposta dele e o seu call no pote";
    const outs = pega(tx, "# cartas em # completam"), rx = X && pega(X[2], "Ele larga #% das vezes\\. Quando (?:paga|continua), você (?:só )?ganha #%\\. Resultado médio: \\+?# bb");
    const grupos = (tx.match(/^• /gm) || []).length, igual = grupos > 1 && !outs ? Math.round(100 / grupos) : 0, imp = extra && `, e acertando ganho mais ${br(extra[1])} bb`;
    const sobe = X && X !== B && (rx ? (rx[0] === 0 ? err(X, `ele larga e levo o pote agora`, `Ele larga 0% das vezes. Pago, você ganha ${rx[1]}%.`) : err(X, `ele larga ${rx[0]}%, e isso já dá lucro`, `Falta o outro lado: pago, você ganha só ${rx[1]}%, e o EV do aumento é ${sg(rx[2])} bb.`)) : err(X, `EV maior que o do call, porque mão pior paga`, limpa(X[2])));
    const x4 = outs && outs[1] < 47 ? outs[0] * 4 : 0;
    const foldPreco = err(F, `tenho ${e}% de equidade e o preço pede ${cru}%`, `Os ${cru}% saem de uma conta ${nomeCru}. ${preco}`);
    if (B === P) {
      if (!extra && e < n) return null;
      return monta(ok(`tenho ${e}% de equidade e o preço pede ${n}%${extra ? imp : ""}`, preco + (ev !== undefined && !/Resultado/.test(base) ? ` EV de ${sg(ev)} bb.` : "")), [
        extra && e < n && err(F, `tenho ${e}% de equidade e o preço pede ${n}%`, `Os números estão certos, mas falta o que você ganha depois: em ${extra[0]}% das vezes, mais ${br(extra[1])} bb.`),
        cru > e && cru !== n && foldPreco, sobe,
        e < 50 ? err(P, `ganho mais da metade das vezes`, `Você ganha ${e}%. Não precisa de metade: basta passar do preço. ${preco}`) : cru > n && cru <= 100 && err(P, `tenho ${e}% de equidade e o preço pede ${cru}%`, `Os ${cru}% saem de uma conta ${nomeCru}. ${preco}`),
        e < 50 && err(F, `tenho ${e}% de equidade, menos da metade`, `Pagar não pede metade. ${preco}`),
        err(F, `o fold tem EV 0 e o do call é negativo`, `O fold vale 0 mesmo, mas o call aqui dá lucro${ev !== undefined ? `: ${sg(ev)} bb` : ""}.`),
        err(P, `já pus fichas no pote e não posso largar`, `Ficha que já está no pote não é mais sua. O que decide é equidade contra preço. ${preco}`),
        err(F, `tenho ${Math.max(1, n - 4)}% de equidade e o preço pede ${n}%`, `O preço está certo, mas a sua equidade é ${e}%.`)], O);
    }
    if (B === F) {
      if (e > n) return null;
      const baixo = Math.max(1, Math.min(e - 1, Math.round(n * .7)));
      return monta(ok(`tenho ${e}% de equidade e o preço pede ${n}%${extra ? ", e os ganhos depois não cobrem" : ""}`, preco + (extra ? ` Mesmo com mais ${br(extra[1])} bb em ${extra[0]}% das vezes, o EV do call é ${sg(ev)} bb.` : "")), [
        x4 > n ? err(P, `${outs[0]} cartas ajudam, vezes 4 dá ${x4}%, e o preço pede ${n}%`, `Vezes 4 é para o flop, com duas cartas por vir. No turn só falta uma: use vezes 2. A sua equidade é ${e}%.`) : igual > n && err(P, `1 dos ${grupos} grupos dele eu venço, dá ${igual}%, e o preço pede ${n}%`, `Os grupos não têm o mesmo tamanho. Conte os combos: a sua equidade é ${e}%.`),
        sobe,
        err(F, `tenho ${e}% de equidade e pagar pede 50%`, `Pagar não pede metade. ${preco} Você tem ${e}%, e é por isso que larga.`),
        e >= 8 && e >= n * .6 && err(P, `tenho ${e}% de equidade e o preço pede ${baixo}%`, `O preço está errado. ${preco}`),
        err(P, `o fold tem EV 0 e o call é positivo`, `Você tem ${e}% e precisa de ${n}%. O call dá prejuízo${ev !== undefined ? `: ${sg(ev)} bb` : ""}.`),
        cru !== n && cru > e && foldPreco,
        err(P, `já pus fichas no pote e não posso largar`, `Ficha que já está no pote não é mais sua. O que decide é equidade contra preço. ${preco}`)], O);
    }
    if (B === X && rx) {
      const [f, g, ex] = rx;
      return monta(ok(`ele larga ${f}% e, pago, ganho ${g}%. EV de ${sg(ex)} bb`, ev !== undefined ? `Pagar daria ${sg(ev)} bb.` : ""), [
        e >= n ? err(P, `tenho ${e}% de equidade e o preço pede ${n}%`, `Os números estão certos e pagar não é ruim, mas o aumento rende mais.`) : err(P, `tenho ${e}% de equidade e o preço pede ${Math.max(1, e - 3)}%`, `O preço está errado. ${preco}`),
        g < 50 ? err(X, `quando ele paga, sou favorito`, `Pago, você ganha ${g}%. O lucro vem de somar isso com os ${f}% em que ele larga.`) : err(X, `quero que ele largue, porque pago eu perco`, `Pago, você ganha ${g}%. Aqui você quer ser pago.`),
        g < 50 && err(F, `se eu aumentar, pago ganho só ${g}%`, `Você esqueceu os ${f}% das vezes em que ele larga na hora.`),
        cru > e && cru !== n ? foldPreco : e < n && err(F, `tenho ${e}% de equidade e o preço pede ${n}%`, `Isso responde se vale pagar. Faltou olhar o aumento.`),
        err(F, `o EV do aumento é negativo`, `O EV do aumento é ${sg(ex)} bb.`), err(P, `aumentar faz as piores largarem e perde valor`, `A conta mostra o contrário: o aumento rende ${sg(ex)} bb.`)], O);
    }
    return null;
  }
  return K ? comCheck() : prefl();

  /* 3. Dar check ou apostar */
  function comCheck() {
    const Z = O.filter((o) => o !== K);
    if (Z.length === 1 && Z[0][0] === "Apostar") {
      const Q = Z[0], c = (pega(K[2], "em média com # bb deste pote") || [])[0], x = (pega(K[2], "(?:chega a|aposta daria) # bb") || [])[0]; if (c === undefined || x === undefined || c === x || pote === undefined) return null;
      if (B === Q) return monta([`Apostar: EV de ${br(x)} bb, contra ${br(c)} bb do check`, `Dando check, você fica em média com ${br(c)} bb deste pote. Com o melhor tamanho, a aposta chega a ${br(x)} bb. Agora falta escolher o tamanho.`], [
        [`Dar check: EV de ${br(x)} bb, contra ${br(c)} bb da aposta`, 0, `Os valores estão trocados. O check rende ${br(c)} bb e a melhor aposta, ${br(x)} bb.`],
        [`Apostar: ele larga sempre e o EV é o pote todo, ${br(pote)} bb`, MEIO, `Apostar é certo, mas ele não larga sempre. Veja no enunciado o que ele paga. O EV é ${br(x)} bb.`],
        [`Dar check: apostar só vale com mais de 50% de equidade`, 0, `A aposta também ganha quando ele larga. Somando os dois lados, ela rende ${br(x)} bb, contra ${br(c)} bb do check.`],
        [`Dar check: quem não aposta não perde, e o EV é igual`, 0, `Não é igual: você deixa ${br(x - c)} bb na mesa em média.`]], O);
      return monta([`Dar check: EV de ${br(c)} bb, contra ${br(x)} bb da melhor aposta`, `Dando check, você fica em média com ${br(c)} bb deste pote. A melhor aposta daria ${br(x)} bb.`], [
        [`Apostar: EV de ${br(c)} bb, contra ${br(x)} bb do check`, Q[1], `Os valores estão trocados. O check rende ${br(c)} bb e a melhor aposta, ${br(x)} bb.`],
        [`Apostar: ele larga sempre e o EV é o pote todo, ${br(pote)} bb`, 0, `Ele não larga sempre. Veja no enunciado o que ele paga. ${limpa(Q[2])}`],
        [`Dar check: o EV da aposta é o pote menos a aposta`, MEIO, `Dar check é certo, mas o EV não sai assim. Some quanto ganha quando ele larga e quanto sobra quando ele paga: ${br(x)} bb.`],
        [`Apostar: a aposta sempre rende mais que o check`, 0, `Aqui não. O check rende ${br(c)} bb, e a melhor aposta, ${br(x)} bb.`]], O);
    }
    if (Z.length !== 2 || pote === undefined) return null;
    const [q1, q2] = Z, tam = (o) => (pega(o[0], "# bb") || [])[0], b1 = tam(q1), b2 = tam(q2); if (!b1 || !b2 || b1 >= b2) return null;
    const outra = B === q1 ? q2 : q1, bB = B === q1 ? b1 : b2, bO = B === q1 ? b2 : b1;
    /* a) valor: quantas piores e quantas melhores pagam */
    const rv = "Pagam # mãos piores e # melhores que a sua\\. Resultado médio: \\+?# bb", v1 = pega(q1[2], rv), v2 = pega(q2[2], rv);
    if (v1 && v2) {
      if (B !== K) {
        const v = B === q1 ? v1 : v2, w = B === q1 ? v2 : v1, maior = B === q2;
        const e1 = maior ? (w[0] > v[0] ? err(outra, `mais mãos piores pagam: ${w[0]}, contra ${v[0]} da grande`, `É verdade, mas cada uma paga menos. O EV da pequena é ${sg(w[2])} bb, e o da grande, ${sg(v[2])} bb.`) : err(outra, `a grande faz as mãos piores largarem`, `As mesmas ${v[0]} piores pagam a grande. A pequena rende ${sg(w[2])} bb, e a grande, ${sg(v[2])} bb.`))
          : w[0] < v[0] ? err(outra, `as mesmas ${v[0]} piores pagam mais fichas. EV de ${sg(v[2] * bO / bB)} bb`, `Só ${w[0]} piores pagam a grande. O EV dela é ${sg(w[2])} bb.`) : err(outra, `aposta maior sempre tem EV maior`, `Aqui não: pagam ${w[0]} piores e ${w[1]} melhores. O EV é ${sg(w[2])} bb.`);
        return monta(ok(`pagam ${v[0]} piores e ${v[1]} melhores. EV de ${sg(v[2])} bb`, `Conta: ganha ${br(bB)} bb de cada pior que paga e perde ${br(bB)} bb para cada melhor.`), [e1,
          v[1] ? err(K, `apostando, pagam ${v[1]} piores e ${v[0]} melhores. EV de ${sg(-v[2])} bb`, `Está invertido: pagam ${v[0]} piores e ${v[1]} melhores.`) : err(K, `só mão melhor paga a aposta`, `Pagam ${v[0]} piores e nenhuma melhor.`),
          err(B, `é blefe, preciso que mão melhor largue`, `É aposta por valor: você quer que as ${v[0]} piores paguem.`),
          err(K, `ganho o mesmo sem arriscar, o EV é igual`, `Não é igual: apostando você ganha mais ${br(v[2])} bb em média.`)], O);
      }
      const m = q1[1] >= q2[1] ? q1 : q2, v = m === q1 ? v1 : v2;
      return monta([`Dar check: na melhor aposta, pagam ${v[0]} piores e ${v[1]} melhores`, `Nenhuma ficha a mais entra no pote. Se você apostar ${br(tam(m))} bb, pagam ${v[0]} piores e ${v[1]} melhores: EV de ${sg(v[2])} bb.`], [
        err(q1, `pagam ${v1[1]} piores e ${v1[0]} melhores`, `Está invertido.`).map((x, i) => i === 2 ? `Está invertido: pagam ${v1[0]} piores e ${v1[1]} melhores. O EV é ${sg(v1[2])} bb.` : x),
        [junta(q2[0], `faz as mãos melhores largarem`), q2[1], `${v2[1]} melhores ainda pagam a grande, e só ${v2[0]} piores. O EV é ${sg(v2[2])} bb.`],
        [`Dar check: não ganho de nenhuma mão dele`, MEIO, `Dar check é certo, mas você ganha de parte das mãos. O problema é que quase só as melhores pagam uma aposta.`],
        [junta(q1[0], `ganho de mais mãos do que perco, então aposto`), q1[1], `O que conta não é quem você vence, é quem paga: ${v1[0]} piores e ${v1[1]} melhores.`]], O);
    }
    /* b) dois jogadores precisam largar */
    const r2 = "Os dois precisam largar: #% de #% dá #%\\. Para dar lucro, essa aposta precisa de #%", d1 = pega(q1[2], r2), d2 = pega(q2[2], r2);
    if (d1 && d2) {
      const media = (d) => Math.round((d[0] + d[1]) / 2), soma = (d) => d[0] + d[1];
      const falso = (o, d) => soma(d) < 100 && soma(d) >= d[3] ? err(o, `${d[0]}% + ${d[1]}% dá ${soma(d)}% de folds, e preciso de ${d[3]}%`, `Não se soma: os dois têm que largar juntos. Multiplique: ${d[0]}% de ${d[1]}% dá ${d[2]}%.`) : media(d) >= d[3] ? err(o, `eles largam ${media(d)}% em média, e preciso de ${d[3]}%`, `Não vale a média: os dois têm que largar juntos. ${d[0]}% de ${d[1]}% dá ${d[2]}%.`) : err(o, `basta um deles largar`, `Os dois precisam largar juntos: ${d[2]}%. A aposta precisa de ${d[3]}%.`);
      if (B !== K) { const d = B === q1 ? d1 : d2, w = B === q1 ? d2 : d1; return monta(ok(`os dois largam juntos ${d[2]}%, e preciso de ${d[3]}%`, `Preço do blefe: ${br(bB)} ÷ (${br(pote)} + ${br(bB)}) = ${d[3]}%.`), [falso(outra, w),
        media(d) !== d[2] && err(B, `eles largam ${media(d)}% em média, e preciso de ${d[3]}%`, `Não vale a média. Multiplique: ${d[0]}% de ${d[1]}% dá ${d[2]}%.`),
        err(K, `os dois largam juntos só ${Math.max(1, Math.min(d[3] - 3, Math.round(d[2] / 2)))}%, e preciso de ${d[3]}%`, `${d[0]}% de ${d[1]}% dá ${d[2]}%, e isso passa do preço.`),
        err(K, `contra dois, todo blefe tem EV negativo`, `Aqui os dois largam juntos ${d[2]}%, mais do que os ${d[3]}% do preço.`)], O); }
      const m = d1[2] - d1[3] >= d2[2] - d2[3] ? [q1, d1] : [q2, d2], d = m[1];
      return monta([`Dar check: na melhor aposta, os dois largam ${d[2]}%, e preciso de ${d[3]}%`, `Os dois precisam largar juntos: ${d[0]}% de ${d[1]}% dá ${d[2]}%. A aposta de ${br(tam(m[0]))} bb só dá lucro com ${d[3]}%.`], [falso(q1, d1), falso(q2, d2),
        [`Dar check: contra dois, todo blefe tem EV negativo`, MEIO, `Dar check é certo aqui, mas não por regra. Blefe contra dois dá lucro quando os dois largam juntos mais do que o preço. Aqui: ${d[2]}% contra ${d[3]}%.`],
        [junta(q1[0], `arrisco pouco, então o EV é positivo`), q1[1], `Barata ou não, ela precisa de ${d1[3]}% de folds e tem ${d1[2]}%.`]], O);
    }
    /* c) blefe no river ou d) aposta com cartas por vir */
    const rb = "Ele larga # de # mãos \\(#%\\)\\. Para dar lucro, essa aposta precisa de #%\\. Resultado médio: \\+?# bb", rs = "Ele larga # de # mãos \\(#%\\)\\. Quando paga, você ainda fica na frente #% das vezes\\. Resultado médio: \\+?# bb";
    const f1 = pega(q1[2], rb), f2 = pega(q2[2], rb), evK = (pega(K[2], "Resultado médio: \\+?#") || [0])[0];
    if (f1 && f2) {
      const evFalso = (d) => d[2] / 100 * pote, facil = (o, d) => d[2] >= 10 ? err(o, `ele larga ${d[2]}%. EV de ${sg(evFalso(d))} bb`, `Isso é só ${d[2]}% do pote. Falta tirar o que você perde quando ele paga: o EV é ${sg(d[4])} bb.`) : err(o, `ele larga mais do que os ${d[3]}% de que preciso`, `Ele larga só ${d[2]}%. O EV é ${sg(d[4])} bb.`);
      if (B !== K) { const d = B === q1 ? f1 : f2, w = B === q1 ? f2 : f1, z = Math.abs(d[3] - 50) > 3 ? 50 : 33; return monta(ok(`ele larga ${d[2]}%, e preciso de ${d[3]}%. EV de ${sg(d[4])} bb`, `Preço do blefe: ${br(bB)} ÷ (${br(pote)} + ${br(bB)}) = ${d[3]}%.`), [facil(outra, w),
        d[2] < 97 && err(K, `ele ainda paga ${100 - d[2]}% das vezes, então o blefe perde`, `Blefe não precisa funcionar sempre. Basta passar de ${d[3]}%, e ele larga ${d[2]}%.`),
        err(B, `ele larga ${d[2]}%, e todo blefe precisa de ${z}%`, `O preço do blefe muda com o tamanho: ${br(bB)} ÷ (${br(pote)} + ${br(bB)}) = ${d[3]}%.`),
        err(K, `sem par, blefe no river tem EV negativo`, `Quem decide é quanto ele larga. Aqui o EV do blefe é ${sg(d[4])} bb, contra ${sg(evK)} bb do check.`)], O); }
      const m = f1[4] >= f2[4] ? [q1, f1] : [q2, f2], d = m[1];
      return monta([`Dar check: na melhor aposta, ele larga ${d[2]}%, e preciso de ${d[3]}%`, `${limpa(K[2])} Apostando ${br(tam(m[0]))} bb, ele larga ${d[2]}%, e o preço do blefe é ${d[3]}%: EV de ${sg(d[4])} bb.`], [facil(q1, f1),
        f2[2] <= f1[2] ? [junta(q2[0], `aposta maior faz ele largar mais`), q2[1], `Aqui não: ele larga ${f2[2]}% nas duas. O EV é ${sg(f2[4])} bb.`] : facil(q2, f2),
        [`Dar check: ganho a maior parte das vezes sem apostar`, MEIO, `Dar check é certo, mas não por isso. ${limpa(K[2])}`],
        [junta(q1[0], `só ganho se ele largar, então preciso blefar`), q1[1], `Blefe só vale se ele larga o bastante. Ele larga ${f1[2]}%, e a aposta precisa de ${f1[3]}%.`]].map((x) => x), O).map((o) => o);
    }
    const s1 = pega(q1[2], rs), s2 = pega(q2[2], rs), eqK = (pega(K[2], "na frente #% das vezes") || [])[0];
    if (s1 && s2 && eqK !== undefined) {
      const semCusto = (d, b) => d[2] / 100 * pote + (1 - d[2] / 100) * d[3] / 100 * (pote + 2 * b), solto = (o, d, b) => err(o, `ele larga ${d[2]}% e, pago, ganho ${d[3]}%. EV de ${sg(semCusto(d, b))} bb`, `Esse EV esqueceu de tirar os ${br(b)} bb que você põe quando ele paga. O certo é ${sg(d[4])} bb.`);
      if (B !== K) { const d = B === q1 ? s1 : s2, w = B === q1 ? s2 : s1, pr = Math.round(100 * bB / (pote + bB)); return monta(ok(`ele larga ${d[2]}% e, pago, ganho ${d[3]}%. EV de ${sg(d[4])} bb`, `O check renderia ${sg(evK)} bb.`), [solto(outra, w, bO),
        d[2] < pr ? err(K, `ele larga ${d[2]}%, e a aposta precisa de ${pr}%`, `Os ${pr}% valem para quem nunca ganha quando é pago. Você ainda ganha ${d[3]}%.`) : eqK < 50 && err(K, `tenho ${eqK}% de equidade, e apostar pede 50%`, `Apostar não pede 50%: ele também larga ${d[2]}% das vezes.`),
        d[3] < 50 ? err(B, `quando ele paga, sou favorito`, `Pago, você ganha ${d[3]}%. O lucro vem de somar isso com as vezes em que ele larga.`) : err(B, `quero que ele largue, porque pago eu perco`, `Pago, você ganha ${d[3]}%. Aqui você quer ser pago.`),
        err(K, `a carta de graça rende mais que a aposta`, `O check rende ${sg(evK)} bb, e a aposta, ${sg(d[4])} bb.`)], O); }
      const m = s1[4] >= s2[4] ? [q1, s1] : [q2, s2], d = m[1];
      return monta([`Dar check: EV de ${sg(evK)} bb. Na melhor aposta, ele larga ${d[2]}%`, `${limpa(K[2])} Apostando ${br(tam(m[0]))} bb, ele larga ${d[2]}% e, pago, você ganha ${d[3]}%: EV de ${sg(d[4])} bb.`], [solto(q1, s1, b1), solto(q2, s2, b2),
        eqK < 50 ? [`Dar check: tenho ${eqK}% de equidade, e apostar pede 50%`, MEIO, `Dar check é certo, mas apostar não pede 50%. O que pesa é que ele larga só ${d[2]}%.`] : [`Dar check: perco para a maior parte das mãos dele`, MEIO, `Dar check é certo, mas você ganha ${eqK}% das vezes.`],
        [junta(q1[0], `ponho pouco para ver a próxima carta mais barato`), q1[1], `Mais barato que isso é o check, que mostra a carta de graça.`]], O);
    }
    return null;
  }

  /* 4. Pré-flop, com a faixa da posição */
  function prefl() {
    const E = q.eu, L = acha(/^Só pagar/), R = acha(/^Aumentar/), h = mao; if (!E || !h || !F || !R) return null;
    if (E.abre && L) {
      const x = pctMaos(E.abre), pos = (E.t.match(/O que o (\S+) abre/) || [])[1] || "", so = Math.max(2, Math.round(x / 4)), n = pote ? Math.round(100 / (pote + 1)) : 0;
      if (B === R && E.abre.includes(h)) return monta(ok(`${h} está nas ${x}% melhores mãos que abrem no ${pos}`, `O ${pos} abre cerca de ${x}% das mãos.`), [
        err(L, `custa só ${n}% do pote, então o preço compensa`, `Barato não é o mesmo que bom: pagando, você não faz ninguém largar e entra num pote com mais gente.`),
        err(F, `no ${pos} só se abrem as ${so}% melhores mãos`, `O ${pos} abre cerca de ${x}%, e ${h} está dentro.`),
        err(R, `aumentando, todos largam sempre`, `Nem sempre largam. ${h} também joga bem quando alguém paga.`),
        err(L, `escondo a força da mão e o EV é o mesmo`, `Não é o mesmo: você perde a chance de levar os blinds na hora e deixa o pote pequeno.`)], O);
      if (B === F && !E.abre.includes(h)) return monta(ok(`${h} fica fora das ${x}% melhores mãos que abrem no ${pos}`, `O ${pos} abre cerca de ${x}% das mãos.`), [
        err(L, `custa só ${n}% do pote, então o preço compensa`, `Barato não é o mesmo que bom.`), err(R, `${h} está nas ${x}% melhores mãos que abrem no ${pos}`, `${h} fica fora dessa faixa.`),
        err(R, `aumentando, todos largam sempre`, `Nem sempre largam.`), err(F, `no ${pos} só se abrem as ${so}% melhores mãos`, `O ${pos} abre cerca de ${x}%.`)], O);
      return null;
    }
    if (E.tri && P) {
      const c = (pega(P[0], "# bb") || [])[0]; if (!c || !pote) return null; const t = pctMaos(E.tri), g = pctMaos(E.paga), n = Math.round(100 * c / (pote + c)), cru = Math.round(100 * c / pote), pr = `Preço: ${br(c)} ÷ ${br(pote + c)} = ${n}%.`;
      const fPreco = err(F, `o preço pede ${cru}% de equidade`, `Faltou somar o seu call no pote. ${pr}`), fSo = err(F, `contra aumento, só jogam as ${Math.max(2, Math.round((t + g) / 5))}% melhores mãos`, `Nessa posição, cerca de ${g}% das mãos pagam e ${t}% aumentam de novo.`);
      if (B === P && E.paga.includes(h)) return monta(ok(`o preço pede ${n}% e ${h} está nas mãos que pagam aqui`, pr), [fPreco,
        err(R, `só mão pior continua, então ganho valor`, limpa(R[2])), err(P, `com esse preço, qualquer mão paga`, `${pr} Preço bom não salva qualquer mão: só cerca de ${g}% delas pagam nessa posição.`), fSo], O);
      if (B === R && E.tri.includes(h)) return monta(ok(`${h} está nas ${t}% que aumentam de novo aqui`, ""), [
        err(P, `o preço pede ${n}% e ${h} tem mais que isso`, `É verdade, mas o aumento rende mais. ${limpa(P[2])}`), fPreco, err(R, `aumentando, ele larga sempre`, `Nem sempre ele larga, e com essa mão tudo bem ser pago.`), fSo], O);
      if (B === F && !E.tri.includes(h) && !E.paga.includes(h)) return monta(ok(`${h} fica fora das mãos que pagam ou aumentam aqui`, ""), [
        err(P, `o preço pede só ${n}%, então qualquer mão paga`, `${pr} Preço bom não salva qualquer mão.`), err(R, `aumentando, ele larga sempre`, `Nem sempre ele larga.`), fPreco, err(P, `já tenho fichas no pote`, `Ficha que já está no pote não é mais sua.`)], O);
    }
    return null;
  }
}
/* Aplica em uma mão inteira. Pode rodar duas vezes sem estragar */
export function cinco(h) {
  if (!h || !h.cartas || h.cartas.length !== 2) return h;
  const RK = "AKQJT98765432", [a, b] = h.cartas.map((x) => x.slice(0, -1).replace("10", "T")), su = h.cartas[0].slice(-1) === h.cartas[1].slice(-1) ? "s" : "o";
  const mao = a === b ? a + a : (RK.indexOf(a) < RK.indexOf(b) ? a + b : b + a) + su;
  const Q = h.perguntas?.length ? h.perguntas : [h];
  Q.forEach((q, i) => { if (q.c5) return; let o = null; try { o = opcoes5(q, Q[i + 1], mao); } catch { o = null; } if (!o) return; q.opcoes = o; q.c5 = 1; q.pergunta = String(q.pergunta).replace(/O que você faz\?$/, "Qual é a jogada certa, pelo motivo certo?"); });
  return h;
}
