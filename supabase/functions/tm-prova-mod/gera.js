// Cria as perguntas da Avaliação de moderador na hora. Cada prova é inédita.
// A resposta certa sai do EV de cada opção, com as suposições escritas na pergunta.
const rf = () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
const ri = (a, b) => a + Math.floor(rf() * (b - a + 1)), um = (a) => a[ri(0, a.length - 1)];
const mistura = (a) => { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = ri(0, i); [x[i], x[j]] = [x[j], x[i]]; } return x; };
const dois = (a) => mistura(a).slice(0, 2).sort((x, y) => x - y);
const P6 = ["LJ", "HJ", "CO", "BTN", "SB", "BB"], P9 = ["UTG", "UTG+1", "MP", ...P6];
const r1 = (x) => Math.round(x * 10 + 1e-9) / 10, r2 = (x) => Math.round(x * 100) / 100, meio = (x) => Math.round(x * 2) / 2;
const f = (x) => String(r1(x)).replace(".", ","), pc = (x) => f(100 * x) + "%", sg = (x) => { const v = r1(x); return (v > 0 ? "+" : "") + (v === 0 ? "0" : f(v)); };
const NP = { s: "♠", h: "♥", d: "♦", c: "♣" }, RK = "23456789TJQKA", fc = (c) => c[0].replace("T", "10") + NP[c[1]];
const sep = (s) => s.match(/../g);
function forca5(c) {
  const r = c.map((x) => RK.indexOf(x[0])).sort((a, b) => b - a), fl = c.every((x) => x[1] === c[0][1]), n = {};
  r.forEach((x) => n[x] = (n[x] || 0) + 1);
  const g = Object.entries(n).map(([a, b]) => [+a, b]).sort((a, b) => b[1] - a[1] || b[0] - a[0]), u = g.map((x) => x[0]);
  let s = -1; if (g.length === 5) { if (r[0] - r[4] === 4) s = r[0]; else if (r.join() === "12,3,2,1,0") s = 3; }
  const k = s >= 0 && fl ? 8 : g[0][1] === 4 ? 7 : g[0][1] === 3 && g[1][1] === 2 ? 6 : fl ? 5 : s >= 0 ? 4 : g[0][1] === 3 ? 3 : g[0][1] === 2 && g[1][1] === 2 ? 2 : g[0][1] === 2 ? 1 : 0;
  return (s >= 0 && (k === 4 || k === 8) ? [s] : u).concat([0, 0, 0, 0, 0]).slice(0, 5).reduce((a, x) => a * 13 + x, k);
}
export function forca(c) {
  if (c.length === 5) return forca5(c);
  let m = -1; for (let i = 0; i < c.length; i++) m = Math.max(m, forca(c.filter((_, j) => j !== i))); return m;
}
const cat = (v) => Math.floor(v / 13 ** 5);
/* Quantos combos existem de verdade que ganham e que perdem para o hero nesta mesa */
function conta(h, b) {
  const D = []; for (const r of RK) for (const s of "shdc") if (!h.includes(r + s) && !b.includes(r + s)) D.push(r + s);
  const eu = forca([...h, ...b]); let melhor = 0, pior = 0;
  for (let i = 0; i < D.length; i++) for (let j = i + 1; j < D.length; j++) { const v = forca([D[i], D[j], ...b]); if (v > eu) melhor++; else if (v < eu && cat(v) >= 1) pior++; }
  return { melhor, pior };
}
export const DRAW = [["As4s", "Ks9s3d7c2h", 0, 9], ["QhJh", "Th4h2s6c3d", 0, 9], ["8d7d", "Kd5d2c3sJh", 0, 9], ["Ac5c", "Qc8c3h6s9d", 0, 9], ["JsTs", "As7s4d2h5c", 0, 9], ["KdTd", "9d6d2s4c3h", 0, 9],
  ["9h8h", "7c6sKd2h3d", 0, 8], ["Td9d", "8s7cAh2d4s", 0, 8], ["QcJd", "Tc9h3s5d2s", 0, 8], ["7s6s", "5d4hKc9c2d", 0, 8]];
export const VAL = [["AhQd", "Ad9c4sQs6h", 2, "dois pares, ases e damas"], ["KcKs", "Td7s3h2c8d", 1, "par de reis"], ["7d7h", "Kc7s2d9h4c", 3, "trinca de 7"], ["AdKh", "Kd8s5c3h2s", 1, "par de reis com ás do lado"],
  ["Tc9c", "8h7d2sJs3c", 4, "sequência até o valete"], ["QsQd", "Qh6c3d8s2h", 3, "trinca de damas"], ["AcJc", "Jd6s4hJh9d", 3, "trinca de valetes"], ["5s5c", "Ah5d9c2sTc", 3, "trinca de 5"], ["KhQh", "Kd9s4cQd7s", 2, "dois pares, reis e damas"], ["AsAd", "9h8c3s5d2d", 1, "par de ases"]];
export const MED = [["AsTd", "Th8c4d2sKc", 1, "par de 10"], ["9s9d", "Qd7c3s5hJc", 1, "par de 9"], ["KdJd", "Js7h5c2dAc", 1, "par de valetes"], ["Ah8h", "8s6d3cTs2c", 1, "par de 8"],
  ["QhTh", "Qs9d5d3cAd", 1, "par de damas"], ["JhJc", "Kh6s4c8d2s", 1, "par de valetes"], ["Kc9c", "9h7d2cQs4s", 1, "par de 9"], ["ThTd", "As7c3d5s2h", 1, "par de 10"]];
const AR = [["QsJd", "Kh7c2d"], ["Jc9s", "Kh7c2d"], ["Td8s", "Ah9c4d"], ["As5d", "Qh8c3s"], ["Kd9c", "Ah6s2c"], ["Ac4s", "Jh7c2d"], ["KsQd", "Th6c2s"], ["9d8d", "Kc5h2s"]];
const ESC = { M: [.09, .3], D: [.035, .09], A: [.035, .12] };

export function geraProva(nM = 7, nD = 7, nA = 2) {
  const uso = {}, certas = {};
  const troca = (...L) => { const m = {}, p = mistura([..."shdc"]);[..."shdc"].forEach((x, i) => m[x] = p[i]); return L.map((s) => sep(s).map((c) => c[0] + m[c[1]])); };
  const pega = (L) => { const c = mistura(L).sort((a, b) => (uso[a[0]] || 0) - (uso[b[0]] || 0))[0]; uso[c[0]] = (uso[c[0]] || 0) + 1; const [h, b] = troca(c[0], c[1]); return [h, b, c[3]]; };
  const tam = (P, R) => [.33, .5, .75, 1, 1.5].map((x) => meio(P * x)).filter((b) => b < R * .8);
  // Sorteia números até a diferença entre a melhor opção e a segunda caber no nível
  const tenta = (tipo, alvo, P, fn) => {
    const [lo, hi] = ESC[alvo];
    for (let k = 0; k < 4000; k++) {
      const r = fn(); if (!r) continue;
      const o = r.ops.map((x) => x[1]).sort((a, b) => b - a), d = (o[0] - o[1]) / P; if (d < lo || d > hi) continue;
      const i = r.ops.findIndex((x) => x[1] === o[0]), n = (j) => certas[tipo + j] || 0;
      if (k < 2500 && n(i) > Math.min(...r.ops.map((_, j) => n(j)))) continue;
      certas[tipo + i] = n(i) + 1;
      return { ...r, i, opcoes: r.ops.map(([t, ev, ex]) => [t, ev === o[0] ? 10 : Math.max(0, Math.min(6, Math.round(7 - 22 * (o[0] - ev) / P))), (ev === o[0] ? "Certo. " : "") + ex]) };
    }
    throw new Error("sem números para " + tipo);
  };
  const Q = {
    blefe: (m, t0, alvo) => tenta("blefe", alvo, m.pot, () => {
      const P = m.pot, N = um([30, 36, 40, 44, 50]), bs = dois(tam(P, m.rest)), k = [ri(N * .22 | 0, N * .68 | 0), ri(N * .22 | 0, N * .68 | 0)].sort((a, b) => a - b); if (k[0] === k[1] || bs.length < 2) return;
      return { bet: 0, t: `${t0} Pote de ${f(P)} bb, e o big blind deu check. Você só ganha se ele foldar. Ele tem ${N} combos. Contra ${f(bs[0])} bb, folda ${k[0]}. Contra ${f(bs[1])} bb, folda ${k[1]}. O que você faz?`,
        ops: [["Dar check", 0, "Você não ganha no showdown: o resultado médio é 0."], ...bs.map((b, i) => [`Apostar ${f(b)} bb`, k[i] / N * P - (N - k[i]) / N * b, `Ele folda ${pc(k[i] / N)} e você precisa de ${pc(b / (P + b))}.`])] };
    }),
    valor: (m, t0, alvo, rua, c) => tenta("valor", alvo, m.pot, () => {
      const P = m.pot, bs = dois(tam(P, m.rest)), N = um([32, 40, 48]), g = [ri(6, 27), ri(6, 27)].sort((a, b) => b - a), mx = Math.min(12, c.melhor), p = [ri(Math.min(2, mx), mx), 0]; p[1] = Math.max(0, p[0] - ri(0, 2)); if (g[0] === g[1] || bs.length < 2 || g[0] + p[0] > N || g[0] > c.pior) return;
      return { bet: 0, t: `${t0} Pote de ${f(P)} bb, e o big blind deu check. Ele tem ${N} combos. Contra ${f(bs[0])} bb, pagam ${g[0]} piores e ${p[0]} melhores. Contra ${f(bs[1])} bb, pagam ${g[1]} piores e ${p[1]} melhores. Ele nunca aumenta.${rua === "River" ? "" : " Conte só o dinheiro desta aposta."} O que você faz?`,
        ops: [["Dar check", 0, "Nenhuma ficha a mais entra no pote nesta rua."], ...bs.map((b, i) => [`Apostar ${f(b)} bb`, b * (g[i] - p[i]) / N, `${f(b)} × (${g[i]} − ${p[i]}) ÷ ${N} = ${sg(b * (g[i] - p[i]) / N)} bb em média.`])] };
    }),
    catch: (m, t0, alvo, c) => tenta("catch", alvo, m.pot, () => {
      const P = m.pot, b = um(tam(P, m.rest)), mx = Math.min(24, c.melhor), v = ri(Math.min(6, mx), mx), w = ri(3, 16), al = Math.min(m.rest, meio(b * 3)), k = ri(0, v >> 1), T = v + w; if (!v) return;
      const evc = w / T * (P + b) - v / T * b, evr = (w + k) / T * (P + b) - (v - k) / T * al;
      return { bet: b, t: `${t0} Pote de ${f(P)} bb, e o big blind aposta ${f(b)} bb. Ele tem ${v} combos melhores que a sua mão e ${w} blefes. Se você aumentar para ${f(al)} bb, ele folda os blefes e ${k} dos melhores. O que você faz?`,
        ops: [["Foldar", 0, "O resultado médio é 0."], [`Pagar ${f(b)} bb`, evc, `Você ganha ${pc(w / T)} e precisa de ${pc(b / (P + 2 * b))}.`], [`Aumentar para ${f(al)} bb`, evr, `Ele folda ${w + k} de ${T} combos. Resultado médio: ${sg(evr)} bb.`]] };
    }),
    projeto: (m, t0, alvo, outs) => tenta("projeto", alvo, m.pot, () => {
      const P = m.pot, b = um(tam(P, m.rest)), p = outs / 46, al = m.rest, z = meio(Math.min(al - b, P * um([.5, .8, 1, 1.3]))), g = um([.3, .4, .5, .6, .7]), F = um([.2, .3, .4, .45, .5, .55, .6, .65, .7]);
      const evc = p * (P + b + g * z) - (1 - p) * b, evr = F * (P + b) + (1 - F) * (p * (P + al) - (1 - p) * al);
      return { bet: b, t: `${t0} Pote de ${f(P)} bb, e o big blind aposta ${f(b)} bb. Você tem ${outs} cartas boas em 46. Se acertar, ele paga mais ${f(z)} bb no river em ${pc(g)} das vezes. Se você for all-in com ${f(al)} bb, ele folda ${pc(F)}. O que você faz?`,
        ops: [["Foldar", 0, "O resultado médio é 0."], [`Pagar ${f(b)} bb`, evc, `Você acerta ${pc(p)}. Com o dinheiro do river, o resultado médio é ${sg(evc)} bb.`], [`Ir all-in com ${f(al)} bb`, evr, `Resultado médio: ${sg(evr)} bb.`]] };
    }),
    semi: (m, t0, alvo, outs, n = 46) => tenta("semi", alvo, m.pot, () => {
      const P = m.pot, bs = dois(tam(P, m.rest)), F = dois([.2, .25, .3, .35, .4, .45, .5, .55, .6]), p = outs / n; if (bs.length < 2) return;
      return { bet: 0, t: `${t0} Pote de ${f(P)} bb, e o big blind deu check. Você tem ${outs} cartas boas em ${n}. Contra ${f(bs[0])} bb, ele folda ${pc(F[0])}. Contra ${f(bs[1])} bb, folda ${pc(F[1])}. Conte só a próxima carta, sem novas apostas. O que você faz?`,
        ops: [["Dar check", p * P, `Você acerta ${pc(p)} de graça: ${sg(p * P)} bb.`], ...bs.map((b, i) => { const ev = F[i] * P + (1 - F[i]) * (p * (P + b) - (1 - p) * b); return [`Apostar ${f(b)} bb`, ev, `Resultado médio: ${sg(ev)} bb.`]; })] };
    }),
    multi: (m, t0, alvo) => tenta("multi", alvo, m.pot, () => {
      const P = m.pot, bs = dois(tam(P, m.rest)), L = [.4, .45, .5, .55, .6, .65, .7, .75, .8], A = dois(L), B = dois(L);
      return { bet: 0, t: `${t0} São três jogadores no flop e o pote é de ${f(P)} bb. O big blind deu check, e o botão fala depois de você. Contra ${f(bs[0])} bb, o big blind folda ${pc(A[0])} e o botão ${pc(B[0])}. Contra ${f(bs[1])} bb, foldam ${pc(A[1])} e ${pc(B[1])}. Quando alguém paga, você perde a aposta. O que você faz?`,
        ops: [["Dar check", 0, "Você não arrisca nada."], ...bs.map((b, i) => { const x = A[i] * B[i]; return [`Apostar ${f(b)} bb`, x * P - (1 - x) * b, `Os dois foldam ${pc(x)} e você precisa de ${pc(b / (P + b))}.`]; })] };
    }),
  };
  function mesa(tres, fundo) {
    const n = um([6, 9]), L = n === 6 ? P6 : P9, cash = rf() < .5, S = fundo ? um([100, 150]) : um(cash ? [100, 120, 150] : [45, 60, 80]), ante = cash ? 0 : .1, op = cash ? 2.5 : 2.2;
    const hero = um(L.slice(0, tres ? -3 : -2)), vs = tres ? ["BTN", "BB"] : ["BB"];
    const ac = L.map((p) => p === hero ? { p, a: "raise", to: op } : vs.includes(p) ? { p, a: "call" } : { p, a: "fold" });
    const m = { n, S, cash, ante, hero, ac, pot: r2(n * ante + .5 + op * (1 + vs.length)), rest: r2(S - ante - op) };
    m.rua = (nome, cs) => ac.push({ rua: nome, cartas: cs.map(fc) }); m.x = (p) => ac.push({ p, a: "check" });
    m.aposta = (b) => { ac.push({ p: hero, a: "bet", to: b }, { p: "BB", a: "call" }); m.pot = r2(m.pot + 2 * b); m.rest = r2(m.rest - b); };
    m.q = (r, i) => { if (r.bet) ac.push({ p: "BB", a: "bet", to: r.bet }); ac.push({ p: hero, a: "pensa", ...(i === undefined ? {} : { q: i }) }); };
    m.ate = (b, n, ap) => [["Flop", b.slice(0, 3)], ["Turn", [b[3]]], ["River", [b[4]]]].slice(0, n).forEach(([nome, cs], i) => { m.rua(nome, cs); if (i === n - 1) return; m.x("BB"); if (i < ap) m.aposta(meio(m.pot * um([.33, .5, .6]))); else m.x(hero); });
    return m;
  }
  const fecha = (m, h, qs, nivel, rua) => {
    const id = "mod-" + [...crypto.getRandomValues(new Uint8Array(8))].map((x) => x.toString(16).padStart(2, "0")).join("");
    const d = { id, titulo: "Avaliação de moderador", nivel, rua, mesa: `${m.cash ? "Cash" : "Torneio"} · Mesa de ${m.n} · ${m.S} bb`, jogadores: m.n, stacks: { "*": m.S }, blinds: [.5, 1], ante: m.ante, hero: m.hero, cartas: h.map(fc), acoes: m.ac, board: [] };
    const P = qs.map(([r, q]) => ({ rua: r, pergunta: q.t, opcoes: q.opcoes }));
    return P.length > 1 ? { ...d, pergunta: "Três decisões na mesma mão.", perguntas: P } : { ...d, pergunta: P[0].pergunta, opcoes: P[0].opcoes };
  };
  const pj = (o) => o === 9 ? "flush" : "sequência";
  function simples(tipo, alvo) {
    const m = mesa(tipo === "multi"); let h, b, x, r, rua = "River";
    if (tipo === "blefe") { [h, b, x] = pega(DRAW); m.ate(b, 3, ri(1, 2)); m.x("BB"); r = Q.blefe(m, `O seu projeto de ${pj(x)} não veio.`, alvo); }
    if (tipo === "valor") { [h, b, x] = pega(VAL); m.ate(b, 3, ri(1, 2)); m.x("BB"); r = Q.valor(m, `Você tem ${x}.`, alvo, "River", conta(h, b)); }
    if (tipo === "catch") { [h, b, x] = pega(MED); m.ate(b, 3, ri(0, 1)); r = Q.catch(m, `Você tem ${x}.`, alvo, conta(h, b)); }
    if (tipo === "projeto") { [h, b, x] = pega(DRAW); rua = "Turn"; m.ate(b, 2, 1); r = Q.projeto(m, `Você tem projeto de ${pj(x)}.`, alvo, x); }
    if (tipo === "semi") { [h, b, x] = pega(DRAW); rua = "Turn"; m.ate(b, 2, 1); m.x("BB"); r = Q.semi(m, `Você tem projeto de ${pj(x)}.`, alvo, x); }
    if (tipo === "multi") { [h, b] = pega(AR); rua = "Flop"; m.rua("Flop", b); m.x("BB"); r = Q.multi(m, "Você não acertou a mesa.", alvo); }
    m.q(r); return fecha(m, h, [[rua, r]], alvo === "M" ? "Médio" : "Difícil", rua);
  }
  function avancada(k) {
    const m = mesa(false, true), dr = k % 2 === 0, [h, b, x] = pega(dr ? DRAW : VAL), qs = [];
    [["Flop", b.slice(0, 3)], ["Turn", [b[3]]], ["River", [b[4]]]].forEach(([nome, cs], i) => {
      m.rua(nome, cs); let r; const vis = b.slice(0, 3 + i), nm = () => cat(forca([...h, ...vis])) === cat(forca([...h, ...b])) ? `Você tem ${x}.` : "Você tem uma mão forte.";
      if (dr) { m.x("BB"); r = i < 2 ? Q.semi(m, i ? "O projeto continua vivo." : `Você tem projeto de ${pj(x)}.`, "A", x, 47 - i) : Q.blefe(m, `O projeto de ${pj(x)} não veio.`, "A"); }
      else if (i < 2) { m.x("BB"); r = Q.valor(m, nm(), "A", nome, conta(h, vis)); }
      else r = Q.catch(m, `${nm()} Agora é ele quem aposta.`, "A", conta(h, b));
      m.q(r, i); qs.push([nome, r]);
      if (i < 2) { const t = r.opcoes[r.i][0]; if (t.startsWith("Apostar")) m.aposta(+t.split(" ")[1].replace(",", ".")); else m.x(m.hero); }
    });
    return fecha(m, h, qs, "Avançado", "Mão inteira");
  }
  const com = (fn) => { for (let t = 0; ; t++) try { return fn(); } catch (e) { if (t > 25) throw e; } };
  const tipos = () => mistura(["blefe", "valor", "catch", "projeto", "semi", "multi"]), lista = (n) => [...tipos(), ...tipos(), ...tipos()].slice(0, n), ini = ri(0, 1);
  return mistura([...lista(nM).map((t) => com(() => simples(t, "M"))), ...lista(nD).map((t) => com(() => simples(t, "D"))), ...Array.from({ length: nA }, (_, i) => com(() => avancada(i + ini)))]);
}
