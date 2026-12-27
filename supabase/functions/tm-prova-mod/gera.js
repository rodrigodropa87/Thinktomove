// Cria as perguntas da Avaliação de moderador na hora. Cada prova é inédita.
// t = pergunta curta, com a história e o tipo de jogador. d = as mãos dele, contadas carta a carta; só aparece na explicação do fim.
// A resposta certa é a opção com o melhor resultado médio.
const rf = () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
const ri = (a, b) => a + Math.floor(rf() * (b - a + 1)), um = (a) => a[ri(0, a.length - 1)];
const mistura = (a) => { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = ri(0, i); [x[i], x[j]] = [x[j], x[i]]; } return x; };
/* Tamanho do primeiro aumento: cresce com a pilha, e o small blind abre maior porque joga sem posição contra o big blind */
export const tamanho = (pos, S, cash, n = 9) => n === 2 ? (cash ? 2.5 : 2) : pos === "SB" ? (S <= 25 ? 2.5 : S < 80 ? 3 : S < 130 ? (cash ? 3 : 3.5) : 4) : S <= 30 ? 2 : S < 80 ? 2.2 : S < 130 ? 2.5 : 3;
/* Aumentar de novo (3-bet), em vezes: mais quando você fala antes no flop, e mais com pilha funda */
export const vezes3 = (ip, S, abriu) => (ip ? 3 : 4) + (S >= 130 && abriu !== "SB" ? .5 : 0);
const P6 = ["LJ", "HJ", "CO", "BTN", "SB", "BB"], P9 = ["UTG", "UTG+1", "MP", ...P6];
const r1 = (x) => Math.round(x * 10 + 1e-9) / 10, r2 = (x) => Math.round(x * 100) / 100, meio = (x) => Math.round(x * 2) / 2;
const f = (x) => String(r1(x)).replace(".", ","), pc = (x) => Math.round(100 * x) + "%", sg = (x) => { const v = r1(x); return (v > 0 ? "+" : "") + (v === 0 ? "0" : f(v)); };
const pp = (b, P) => Math.round(100 * b / P);
/* Cartas: inteiro 0..51 = valor*4 + naipe */
const RK = "23456789TJQKA", NP = "♠♥♦♣", fc = (c) => RK[c >> 2].replace("T", "10") + NP[c & 3];
const NM = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "valetes", "damas", "reis", "ases"];
const reta = (m) => { for (let h = 12; h >= 4; h--) if ((m >> (h - 4) & 31) === 31) return h; return (m & 4111) === 4111 ? 3 : -1; };
export function forca(c) {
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
export const cat = (v) => Math.floor(v / 2 ** 20);
/* Projeto: 9 = flush, 8 = sequência nas duas pontas, 17 = os dois, 0 = nenhum */
export function projeto(h, b) {
  const c = [...h, ...b], q = [0, 0, 0, 0]; let m = 0, mb = 0; c.forEach((x) => { q[x & 3]++; m |= 1 << (x >> 2); }); b.forEach((x) => mb |= 1 << (x >> 2));
  let k = 0; for (let r = 0; r < 13; r++) if (!(m >> r & 1) && reta(m | 1 << r) >= 0 && reta(mb | 1 << r) < 0) k++;
  return (q.some((x) => x === 4) ? 9 : 0) + (k >= 2 ? 8 : 0);
}
/* Mãos com que o big blind (ou o botão) paga um raise antes do flop */
const BASE = "22 33 44 55 66 77 88 99 A2s A3s A4s A5s A6s A7s A8s A9s ATs K9s KTs KJs Q9s QTs QJs J9s JTs T8s T9s 98s 97s 87s 76s 65s 54s AJo ATo KQo KJo QJo JTo".split(" ");
const LARGA = [...BASE, ..."K5s K6s K7s K8s Q8s J8s T7s 86s 75s 64s A9o A8o A7o KTo QTo K9o T9o 98o".split(" ")];
/* Mãos de cada situação: quem abre cedo tem mãos mais fortes; quem só paga não tem AA nem KK, porque aumentaria de novo */
const L_ = (s) => s.split(" ");
const PAGA = L_("22 33 44 55 66 77 88 99 TT JJ AQs AJs ATs KQs KJs QJs QTs JTs T9s 98s 87s 76s 65s AQo KQo");
const CEDO = L_("22 33 44 55 66 77 88 99 TT JJ QQ KK AA AKs AQs AJs ATs A5s A4s KQs KJs KTs QJs QTs JTs T9s 98s 87s AKo AQo AJo KQo");
const MEIO = [...CEDO, ...L_("A9s A8s A7s A6s A3s A2s K9s Q9s J9s 76s 65s 54s ATo KJo QJo")];
const TARDE = [...MEIO, ...L_("K8s K7s K6s K5s Q8s J8s T8s 97s 86s 75s A9o A8o A7o KTo QTo JTo T9o")];
const PAGA3 = L_("77 88 99 TT JJ QQ AKs AQs AJs ATs KQs KJs QJs JTs T9s 98s AKo AQo KQo");
// O herói só paga 3-bet com mão que não gera discussão no pré-flop (pedido de 27/dez). O range do adversário segue em PAGA3.
const HEROI3 = L_("99 TT JJ QQ AKs AQs AJs ATs KQs JTs AKo");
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
const POSG = ["SB", "BB", "UTG", "UTG+1", "MP", "LJ", "HJ", "CO", "BTN"]; // ordem de quem fala depois do flop
const abre = (nome) => { const a = RK.indexOf(nome[0]), b = RK.indexOf(nome[1]), L = []; for (let s = 0; s < 4; s++) for (let t = 0; t < 4; t++) if (a === b ? s < t : nome[2] === "s" ? s === t : s !== t) L.push([a * 4 + s, b * 4 + t, nome]); return L; };
const monta = (L, mortas) => L.flatMap(abre).filter((c) => !mortas.includes(c[0]) && !mortas.includes(c[1]));
/* Grupos: nada, proj (projeto), fraco (par abaixo da maior carta da mesa), alto (par com a maior carta, ou acima), forte (dois pares ou melhor) */
function grupo(c, b) {
  const h = [c[0], c[1]], v = forca([...h, ...b]), k = cat(v);
  if (k >= 2) return "forte";
  if (k === 1) return Math.floor((v - 2 ** 20) / 4096) >= Math.max(...b.map((x) => x >> 2)) ? "alto" : "fraco";
  return b.length < 5 && projeto(h, b) ? "proj" : "nada";
}
const ROT = { nada: "sem par", proj: "projetos", fraco: "pares fracos", alto: "pares altos", forte: "dois pares ou melhor" }, ORD = ["nada", "proj", "fraco", "alto", "forte"];
const PERFIL = {
  comum: { t: "Ele é um jogador comum: com par fraco, paga aposta pequena e larga aposta grande.", S: ["nada"], G: ["nada", "fraco"] },
  pagador: { t: "Ele é um jogador que paga demais: com qualquer par, paga qualquer aposta.", S: ["nada"], G: ["nada"] },
  cuidadoso: { t: "Ele é um jogador cuidadoso: com par fraco, larga qualquer aposta. Com par alto, larga aposta grande.", S: ["nada", "fraco"], G: ["nada", "fraco", "alto"] },
};
const ESC = { M: [.2, 1.5], D: [.1, .2], A: [.1, .9] }; // diferença mínima entre a melhor opção e a segunda, em potes

/* F (opcional, usado só pelo treino) = formato da mesa: ver tools/maos/formatos.mjs. Sem F, tudo fica como na Avaliação de moderador */
export function geraProva(nM = 7, nD = 7, nA = 2, F = null) {
  const certas = {};
  const tenta = (tipo, alvo, P, fn) => {
    const [lo, hi] = ESC[alvo], ok = [];
    for (let k = 0; k < 40; k++) {
      const r = fn(); if (!r) continue;
      const o = r.ops.map((x) => x[1]).sort((a, b) => b - a), d = (o[0] - o[1]) / P; if (d < lo || d > hi) continue;
      ok.push({ ...r, i: r.ops.findIndex((x) => x[1] === o[0]), o });
    }
    if (!ok.length) throw new Error("sem números para " + tipo);
    const n = (r) => certas[tipo + r.i] || 0, r = ok.sort((a, b) => n(a) - n(b))[0]; certas[tipo + r.i] = n(r) + 1;
    // Quando o certo é não apostar, o motivo está na outra opção: mostra a conta dela
    if (r.i === 0) { const x = r.ops.slice(1).sort((a, b) => b[1] - a[1])[0]; r.ops[0][2] += ` E a outra opção, “${x[0]}”? ${x[2]}`; }
    return { ...r, opcoes: r.ops.map(([t, ev, ex]) => [t, ev === r.o[0] ? 10 : Math.max(0, Math.min(6, Math.round(7 - 22 * (r.o[0] - ev) / P))), (ev === r.o[0] ? "Certo. " : "") + ex]) };
  };
  const duas = (m) => { const b = [um([.33, .5]), um([.75, 1, 1.5])].map((x) => meio(m.pot * x)); return b[1] < m.rest * .8 && b[0] >= 1 && b[1] > b[0] ? b : null; };
  /* Conta as mãos dele por grupo, e de quantas o hero ganha ou perde agora */
  function conta(L, h, b) {
    const eu = forca([...h, ...b]), G = {}; for (const g of ORD) G[g] = { n: 0, g: 0, p: 0, nomes: {} };
    for (const c of L) { const g = G[grupo(c, b)], v = forca([c[0], c[1], ...b]); g.n++; if (v < eu) g.g++; else if (v > eu) g.p++; g.nomes[c[2]] = (g.nomes[c[2]] || 0) + 1; }
    return G;
  }
  /* Conta carta a carta: em que parte das vezes o hero fica na frente depois da próxima carta (ou agora, no river), contra as mãos dele dos grupos gs.
     Inclui os pares que passam na frente e tira as cartas que ajudam mais a ele. */
  function frente(m, gs) {
    let w = 0, t = 0; const V = m.vil.filter((c) => gs.includes(grupo(c, m.b))), ve = (c, b) => { const a = forca([...m.h, ...b]), z = forca([c[0], c[1], ...b]); w += a > z ? 1 : a === z ? .5 : 0; t++; };
    for (const c of V) { if (m.b.length === 5) { ve(c, m.b); continue; } for (let x = 0; x < 52; x++) if (![...m.h, ...m.b, c[0], c[1]].includes(x)) ve(c, [...m.b, x]); }
    return t ? w / t : 0;
  }
  const soma = (G, gs, k = "n") => gs.reduce((s, g) => s + G[g][k], 0);
  const ex = (g) => mistura(Object.keys(g.nomes)).slice(0, 3).sort((a, b) => RK.indexOf(b[0]) - RK.indexOf(a[0])).join(", ");
  const linhas = (G, res, rot = {}) => { const T = soma(G, ORD); return ORD.filter((g) => G[g].n).map((g) => `• ${G[g].n} ${rot[g] || ROT[g]} (${pc(G[g].n / T)}): ${ex(G[g])}${res ? " → " + (G[g].p === 0 ? "você ganha" : G[g].g === 0 ? "você perde" : `ganha de ${G[g].g} e perde de ${G[g].p}`) : ""}`).join("\n"); };
  const rotulos = (m) => m.r === "River" && m.pagou ? { nada: "projetos que não vieram" } : {};
  const semPar = (m) => m.r === "River" ? "Sem par, ele larga qualquer aposta." : "Sem nada, ele larga. Com projeto, ele paga.";
  const opA = (b, P, i) => `Aposta ${i ? "grande" : "pequena"}: ${f(b)} bb (${pp(b, P)}% do pote)`;

  const Q = {
    // Blefe no river e semi-blefe no flop e no turn: p = chance de melhorar na próxima carta
    blefe: (m, t0, alvo, outs = 0, n = 46) => { const G = conta(m.vil, m.h, m.b), T = soma(G, ORD), p = frente(m, ORD), pg = [PERFIL.pagador.S, PERFIL.comum.G, PERFIL.cuidadoso.G].map((L) => frente(m, ORD.filter((g) => !L.includes(g)))), txt = linhas(G, 0, rotulos(m)); return tenta(outs ? "semi" : "blefe", alvo, m.pot, () => {
      const P = m.pot, bs = duas(m), pf = PERFIL[um(Object.keys(PERFIL))]; if (!bs) return;
      return { bet: 0, t: `${m.hist}\n${t0}\nPote de ${f(P)} bb. ${m.vez}\n${pf.t}\nO que você faz?`, d: `${outs ? `${outs} cartas em ${n} completam o seu projeto (${pc(outs / n)}).\n` : ""}Ele chega aqui com ${T} combinações de mãos:\n${txt}\n${semPar(m)}`,
        ops: [["Dar check", p * P, outs ? `Você vê a próxima carta de graça e fica na frente ${pc(p)} das vezes. Resultado médio: ${sg(p * P)} bb.` : p ? `Ninguém aposta mais, e você ganha ${pc(p)} das vezes: só das mãos sem par menores que a sua. Resultado médio: ${sg(p * P)} bb.` : "Sem par, você não ganha no fim da mão. Resultado médio: 0."],
          ...bs.map((b, i) => { const g = i ? pf.G : pf.S, F = soma(G, g) / T, w = pg[g.length - 1], ev = F * P + (1 - F) * (w * (P + b) - (1 - w) * b); return [opA(b, P, i), ev, `Ele larga ${soma(G, i ? pf.G : pf.S)} de ${T} mãos (${pc(F)}).${outs ? ` Quando paga, você ainda fica na frente ${pc(w)} das vezes.` : ` Para dar lucro, essa aposta precisa de ${pc(b / (P + b))}.`} Resultado médio: ${sg(ev)} bb.`, b]; })] };
    }); },
    valor: (m, t0, alvo) => { const G = conta(m.vil, m.h, m.b), T = soma(G, ORD), txt = linhas(G, 1, rotulos(m)); return tenta("valor", alvo, m.pot, () => {
      const P = m.pot, bs = duas(m), pf = PERFIL[um(Object.keys(PERFIL))]; if (!bs) return;
      return { bet: 0, t: `${m.hist}\n${t0}\nPote de ${f(P)} bb. ${m.vez}\n${pf.t}\nO que você faz?`, d: `Ele chega aqui com ${T} combinações de mãos:\n${txt}\n${semPar(m)}${m.r === "River" ? "" : "\nA conta considera só o dinheiro desta aposta."}`,
        ops: [["Dar check", 0, "Nenhuma ficha a mais entra no pote agora."], ...bs.map((b, i) => { const pg = ORD.filter((g) => !(i ? pf.G : pf.S).includes(g)), g = soma(G, pg, "g"), p = soma(G, pg, "p"), ev = b * (g - p) / T;
          return [opA(b, P, i), ev, `Pagam ${g} mãos piores e ${p} melhores que a sua. Resultado médio: ${sg(ev)} bb.`, b]; })] };
    }); },
    catch: (m, t0, alvo) => { const G = conta(m.vil, m.h, m.b); return tenta("catch", alvo, m.pot, () => {
      const P = m.pot, b = meio(P * um([.33, .5, .75, 1, 1.5])), al = Math.min(m.rest, meio(b * 3)), parte = um([1, .5, 1 / 3]), w = Math.round(G.nada.n * parte), A = { alto: G.alto, forte: G.forte }, so = um([["forte"], ["alto", "forte"]]);
      const g = so.reduce((s, k) => s + A[k].g, 0), p = so.reduce((s, k) => s + A[k].p, 0), T = w + g + p; if (b < 1 || b >= m.rest * .8 || !w || p < 2) return;
      const C = { alto: "pares altos", forte: "dois pares ou melhor" }, evc = (w + g) / T * (P + b) - p / T * b, evr = (w + g) / T * (P + b) - p / T * al;
      return { bet: b, t: `${m.hist}\n${t0}\nPote de ${f(P)} bb. Ele aposta ${f(b)} bb (${pp(b, P)}% do pote).\nEle blefa ${parte === 1 ? "muito" : parte === .5 ? "de vez em quando" : "pouco"}, e aposta ${so.length > 1 ? "por valor com par alto ou melhor" : "por valor só com dois pares ou melhor"}.\nO que você faz?`, d: `Ele só aposta assim com estas mãos:\n${so.filter((k) => A[k].n).map((k) => `• ${A[k].g + A[k].p} ${C[k]}: ${ex(A[k])} → ${A[k].g ? `você ganha de ${A[k].g} e perde de ${A[k].p}` : "você perde"}`).join("\n")}\n• ${w} blefes: ${parte === 1 ? "todos os" : parte === .5 ? "metade dos" : "um terço dos"} ${m.pagou ? "projetos que não vieram" : "sem par"} (${ex(G.nada)}) → você ganha\nSe você aumentar, só paga quem ganha de você.`,
        ops: [["Foldar", 0, "Você não perde mais nada. Resultado médio: 0."], [`Pagar ${f(b)} bb (${pp(b, P)}% do pote)`, evc, `Você ganha de ${w + g} em ${T} mãos (${pc((w + g) / T)}). Para pagar, precisa de ${pc(b / (P + 2 * b))}. Resultado médio: ${sg(evc)} bb.`],
          [`Aumentar para ${f(al)} bb (${pp(al - b, P + 2 * b)}% do pote)`, evr, `As piores largam e as melhores pagam: você arrisca mais e não ganha nada a mais. Resultado médio: ${sg(evr)} bb.`]] };
    }); },
    projeto: (m, t0, alvo, outs) => { const G = conta(m.vil, m.h, m.b), W = [["fraco", "alto", "forte"], ["fraco", "alto", "forte"], ["alto", "forte"], ["forte"]].map((g) => frente(m, g)); return tenta("projeto", alvo, m.pot, () => {
      const P = m.pot, b = meio(P * um([.33, .5, .75, 1])), tudo = m.rest <= 3 * P, al = tudo ? m.rest : meio(b * 3.5), gs = ["fraco", "alto", "forte"], T = soma(G, gs), L = um(tudo ? [[], ["fraco"], ["fraco", "alto"]] : [[], ["fraco"]]), z = meio(P * um([.5, 1, 1.5])); if (b < 1 || z > m.rest - b || al <= b || al > m.rest || !T) return;
      const w = W[0], p = W[1 + L.length], F = soma(G, L) / T, q = (G.alto.n + G.forte.n) / T * W[2], evc = w * (P + b) + q * z - (1 - w) * b, evr = F * (P + b) + (1 - F) * (p * (P + al) - (1 - p) * al);
      return { bet: b, t: `${m.hist}\n${t0}\nPote de ${f(P)} bb. Ele aposta ${f(b)} bb (${pp(b, P)}% do pote).\nSe você melhorar e passar na frente, ele paga mais ${f(z)} bb com par alto ou melhor.\nSe você ${tudo ? "for all-in" : "aumentar"}, ${L.length === 2 ? "ele só paga com dois pares ou melhor" : L.length ? "ele larga os pares fracos" : "ele paga com tudo"}.\nO que você faz?`, d: `${outs} cartas em 46 completam o seu projeto (${pc(outs / 46)}). Contando também os pares que passam na frente, e tirando as cartas que ajudam mais a ele, você ganha ${pc(w)} das vezes.\nEle aposta com ${T} combinações de mãos:\n${gs.filter((g) => G[g].n).map((g) => `• ${G[g].n} ${ROT[g]} (${pc(G[g].n / T)}): ${ex(G[g])}`).join("\n")}`,
        ops: [["Foldar", 0, "Você não perde mais nada. Resultado médio: 0."], [`Pagar ${f(b)} bb (${pp(b, P)}% do pote)`, evc, `Você ganha ${pc(w)} das vezes. Em ${pc(q)} das vezes, ganha ainda mais ${f(z)} bb. Resultado médio: ${sg(evc)} bb.`],
          [`${tudo ? "All-in de" : "Aumentar para"} ${f(al)} bb (${pp(al - b, P + 2 * b)}% do pote)`, evr, `Ele larga ${pc(F)} das vezes. Quando paga, você só ganha ${pc(p)}. Resultado médio: ${sg(evr)} bb.`]] };
    }); },
    multi: (m, alvo) => { const A = conta(monta(faixa(m.dois[0], "pagou", m.hero), [...m.h, ...m.b]), m.h, m.b), B = conta(monta(faixa(m.dois[1], "pagou", m.hero), [...m.h, ...m.b]), m.h, m.b), s = (G, g) => Math.round(100 * soma(G, g) / soma(G, ORD)) / 100; return tenta("multi", alvo, m.pot, () => {
      const P = m.pot, bs = duas(m), x = [s(A, ["nada"]), s(A, ["fraco"])], y = [s(B, ["nada"]), s(B, ["fraco"])], gr = rf() < .6; if (!bs) return;
      return { bet: 0, t: `Você abriu no ${m.hero}. O ${m.dois[0]} e o ${m.dois[1]} pagaram.\nVocê não acertou a mesa.\nPote de ${f(P)} bb, com três jogadores. ${m.vez}\nSem par, eles largam. ${gr ? "Com par fraco, pagam a aposta pequena e largam a grande." : "Com qualquer par, pagam as duas apostas."}\nO que você faz?`, d: `O que cada um costuma ter nesta mesa:\n• ${m.dois[0]}: ${pc(x[0])} sem nada, ${pc(x[1])} com par fraco\n• ${m.dois[1]}: ${pc(y[0])} sem nada, ${pc(y[1])} com par fraco\nA conta considera que você perde a aposta quando alguém paga.`,
        ops: [["Dar check", 0, "Você não arrisca nada."], ...bs.map((b, i) => { const u = i && gr ? 1 : 0, a = x[0] + u * x[1], c = y[0] + u * y[1], F = a * c, ev = F * P - (1 - F) * b; return [opA(b, P, i), ev, `Os dois precisam largar: ${pc(a)} de ${pc(c)} dá ${pc(F)}. Para dar lucro, essa aposta precisa de ${pc(b / (P + b))}.`, b]; })] };
    }); },
  };
  /* Sorteia cartas até a história fazer sentido */
  function cartas(tipo) {
    for (let k = 0; k < 60000; k++) {
      const D = new Set(); while (D.size < 7) D.add(ri(0, 51)); const c = [...D], h = c.slice(0, 2).sort((a, b) => b - a), b = c.slice(2);
      if (new Set(b.map((x) => x >> 2)).size < 5 || [0, 1, 2, 3].some((s) => b.filter((x) => (x & 3) === s).length > 2)) continue;
      if (reta(b.reduce((m, x) => m | 1 << (x >> 2), 0)) >= 0) continue;
      const joga = h[0] >> 2 === h[1] >> 2 || ((h[0] & 3) === (h[1] & 3) && (h[0] >> 2 >= 11 || (h[0] >> 2) - (h[1] >> 2) <= 3)) || h[1] >> 2 >= 8; if (!joga) continue; // só mãos que alguém joga de verdade
      const F = b.slice(0, 3), K = cat(forca([...h, ...b])), alto = h[0] >> 2 >= 7;
      if (tipo === "draw") { if (K !== 0 || !(h[0] >> 2 >= 4)) continue; const p = projeto(h, F); if ((p === 8 || p === 9) && projeto(h, b.slice(0, 4)) === p) return { h, b, outs: p }; continue; }
      if (tipo === "nada") { if (cat(forca([...h, ...F])) === 0 && !projeto(h, F) && alto) return { h, b }; continue; }
      const v = forca([...h, ...b]), rp = Math.floor((v - 2 ** 20) / 4096), mx = Math.max(...b.map((x) => x >> 2)), mf = Math.max(...F.map((x) => x >> 2)), vf = forca([...h, ...F]), kf = cat(vf);
      if (tipo === "forte") { if (kf >= 1 && kf <= 3 && (K === 2 || K === 3 || (K === 1 && rp >= mx && h[1] >> 2 >= 8)) && (kf > 1 || Math.floor((vf - 2 ** 20) / 4096) >= mf)) return { h, b }; }
      else if (K === 1 && kf === 1 && rp >= 4 && rp < mx) return { h, b };
    }
    throw new Error("sem cartas");
  }
  const nome = (h, b) => { const v = forca([...h, ...b]), k = cat(v), R = v - k * 2 ** 20; return k === 1 ? `par de ${NM[Math.floor(R / 4096)]}` : k === 2 ? `dois pares: ${NM[Math.floor(R / 256)]} e ${NM[Math.floor(R / 16) % 16]}` : k === 3 ? `trinca de ${NM[Math.floor(R / 256)]}` : "uma mão forte"; };
  /* Escolhe quem enfrenta quem. Nenhuma dupla se repete na prova, e os blinds aparecem em no máximo 5 mãos (o big blind, em 3) */
  const duplas = new Set(); let bbs = 0, sbs = 0;
  function mesa(C, tres, fundo) {
    const n = um(F ? F.n : [6, 9, 9]), L = P9.slice(9 - n).map((p, i) => n === 3 && i === 0 ? "BTN" : p), cash = F ? F.cash : rf() < .5, S = F ? um(F.S) : fundo ? um([100, 150]) : um(cash ? [100, 120, 150] : [45, 60, 80]), ante = cash ? 0 : .1;
    const POSF = n === 2 ? ["BB", "SB"] : POSG; // no 1 contra 1, o small blind é o botão e fala por último depois do flop
    const mao = RK[C.h[0] >> 2] + RK[C.h[1] >> 2] + (C.h[0] >> 2 === C.h[1] >> 2 ? "" : (C.h[0] & 3) === (C.h[1] & 3) ? "s" : "o");
    const joga = (pos, papel, rival) => !(pos === "SB" && papel === "pagou" && !F?.faixa) && (F?.faixa || faixa)(pos, papel, rival).includes(mao); // o hero só entra com mãos que aquela posição joga
    const pode3 = !tres && !fundo && !F?.semTri && S >= 80, so3 = (B, A) => pode3 && TRES.includes(mao) && !joga(B, "pagou", A); // mão forte demais para só pagar: aumenta de novo
    let i, j, k = -1; for (let z = 0; ; z++) {
      i = ri(0, L.length - (tres ? 3 : 2)); j = ri(i + 1, L.length - 1); if (tres) { k = ri(i + 1, L.length - 1); if (k === j) continue; if (k < j) [j, k] = [k, j]; }
      const D = [L[i], L[j], L[k]], bb = D.includes("BB"), sb = D.includes("SB"); if (z < 600 && !F?.par && !joga(L[i], "abriu", L[j]) && (tres || (!joga(L[j], "pagou", L[i]) && !so3(L[j], L[i])))) continue; if (z < 400 && (duplas.has(L[i] + L[j]) || (bb && bbs >= 3) || (sb && sbs >= 3) || ((bb || sb) && (bbs + sbs >= 5 || rf() < .6)))) continue; break;
    }
    if (F?.par) [i, j] = F.par.map((p) => L.indexOf(p));
    const A = L[i], B = L[j], op = F?.op || tamanho(A, S, cash, n), jA = joga(A, "abriu", B), s3 = !tres && so3(B, A), jB = s3 || joga(B, "pagou", A); if (!jA && (tres || !jB)) throw new Error("mão fora da faixa");
    const heroAbre = tres || (jA && jB ? rf() < .5 : jA), tri = (!heroAbre && s3) || (pode3 && (heroAbre ? HEROI3 : TRES).includes(mao) && rf() < .35), hero = heroAbre ? A : B, V = heroAbre ? B : A;
    const para = tri ? meio(op * vezes3(POSF.indexOf(B) > POSF.indexOf(A), S, A)) : op, dentro = tres ? [A, B, L[k]] : [A, B];
    const ac = L.map((p) => p === A ? { p, a: "raise", to: op } : p === B && tri ? { p, a: "raise", to: para } : dentro.includes(p) ? { p, a: "call" } : { p, a: "fold" }); if (tri) ac.push({ p: A, a: "call" });
    const antes = POSF.indexOf(V) < POSF.indexOf(hero);
    const m = { n, S, cash, ante, hero, V, ac, h: C.h, todas: C.b, b: [], pot: r2(n * ante + para * dentro.length + (dentro.includes("SB") ? 0 : .5) + (dentro.includes("BB") ? 0 : 1)), rest: r2(S - ante - para), pagou: false };
    m.dois = tres ? [B, L[k]].sort((x, y) => POSF.indexOf(x) - POSF.indexOf(y)) : null;
    m.marca = () => { duplas.add(A + B); if (dentro.includes("BB")) bbs++; if (dentro.includes("SB")) sbs++; };
    m.vil = monta(tri ? (heroAbre ? TRES : PAGA3) : (F?.faixa || faixa)(V, heroAbre ? "pagou" : "abriu", hero), [...C.h, ...C.b]);
    m.hist = tri ? (heroAbre ? `Você abriu no ${A}. O ${B} aumentou de novo (3-bet), e você pagou.` : `O ${A} abriu. Você aumentou de novo (3-bet) no ${B}, e ele pagou.`) : heroAbre ? `Você abriu no ${A}, e o ${B} pagou.` : `O ${A} abriu, e você pagou no ${B}.`;
    if (tres) { const x = m.dois.filter((p) => POSF.indexOf(p) < POSF.indexOf(hero)), y = m.dois.filter((p) => !x.includes(p)); m.vez = `${x.length ? `${x.length > 1 ? `O ${x[0]} e o ${x[1]} deram` : `O ${x[0]} deu`} check. ` : "Você fala primeiro. "}${y.length && x.length ? `O ${y[0]} fala depois de você.` : ""}`.trim(); m.primeiros = x; }
    else { m.vez = antes ? "Ele deu check." : "Você fala primeiro."; m.primeiros = antes ? [V] : []; }
    m.rua = (i) => { m.r = ["Flop", "Turn", "River"][i]; m.b = C.b.slice(0, 3 + i); ac.push({ rua: m.r, cartas: (i ? [C.b[2 + i]] : m.b).map(fc) }); };
    m.x = (p) => ac.push({ p, a: "check" });
    m.chega = () => m.primeiros.forEach(m.x); // quem fala antes do hero dá check
    m.passa = () => { m.x(hero); if (!antes) m.x(V); }; // ninguém aposta nesta rua
    /* Ele pagou: quem não tinha nada já largou */
    m.aposta = (b) => { ac.push({ p: hero, a: "bet", to: b }, { p: V, a: "call" }); m.pot = r2(m.pot + 2 * b); m.rest = r2(m.rest - b); m.vil = m.vil.filter((c) => grupo(c, m.b) !== "nada"); m.pagou = true; };
    m.q = (r, i) => { if (r.bet) { if (!antes) m.x(hero); ac.push({ p: V, a: "bet", to: r.bet }); } ac.push({ p: hero, a: "pensa", ...(i === undefined ? {} : { q: i }) }); };
    m.ate = (n, ap) => { for (let i = 0; i < n; i++) { m.rua(i); if (i === n - 1) return; m.chega(); if (i < ap) m.aposta(meio(m.pot * um([.33, .5, .6]))); else m.passa(); } };
    return m;
  }
  const fecha = (m, qs, nivel, rua, tipo) => {
    const id = "mod-" + [...crypto.getRandomValues(new Uint8Array(8))].map((x) => x.toString(16).padStart(2, "0")).join("");
    const d = { id, titulo: "Avaliação de moderador", tipo, rival: m.dois ? m.dois.join(" e ") : m.V, nivel, rua, mesa: F ? `${F.nome} · ${m.n === 2 ? "1 contra 1" : `Mesa de ${m.n}`} · ${m.S} bb` : `${m.cash ? "Cash" : "Torneio"} · Mesa de ${m.n} · ${m.S} bb`, jogadores: m.n, stacks: { "*": m.S }, blinds: [.5, 1], ante: m.ante, hero: m.hero, cartas: m.h.map(fc), acoes: m.ac, board: [] };
    const P = qs.map(([r, q]) => ({ rua: r, pergunta: q.t, detalhe: q.d, opcoes: q.opcoes }));
    return P.length > 1 ? { ...d, pergunta: "Três decisões na mesma mão.", perguntas: P } : { ...d, pergunta: P[0].pergunta, detalhe: P[0].detalhe, opcoes: P[0].opcoes };
  };
  const pj = (o) => o === 9 ? "flush" : "sequência";
  function simples(tipo, alvo) {
    const C = cartas({ valor: "forte", catch: "medio", multi: "nada" }[tipo] || "draw"), m = mesa(C, tipo === "multi"); let r;
    if (tipo === "blefe") { m.ate(3, ri(1, 2)); m.chega(); r = Q.blefe(m, `Seu projeto de ${pj(C.outs)} não veio.`, alvo); }
    if (tipo === "valor") { m.ate(3, ri(1, 2)); m.chega(); r = Q.valor(m, `Você tem ${nome(m.h, m.b)}.`, alvo); }
    if (tipo === "catch") { m.ate(3, ri(0, 1)); r = Q.catch(m, `Você tem ${nome(m.h, m.b)}.`, alvo); }
    if (tipo === "projeto") { m.ate(2, 0); r = Q.projeto(m, `Você tem projeto de ${pj(C.outs)}.`, alvo, C.outs); }
    if (tipo === "semi") { m.ate(2, 1); m.chega(); r = Q.blefe(m, `Você tem projeto de ${pj(C.outs)}.`, alvo, C.outs); }
    if (tipo === "multi") { m.ate(1, 0); m.chega(); r = Q.multi(m, alvo); }
    m.q(r); m.marca(); return fecha(m, [[m.r, r]], alvo === "M" ? "Médio" : "Difícil", m.r, tipo);
  }
  function avancada(k) {
    const dr = k % 2 === 0, C = cartas(dr ? "draw" : "forte"), m = mesa(C, false, true), qs = [];
    for (let i = 0; i < 3; i++) {
      m.rua(i); m.chega(); const tem = () => `Você tem ${nome(m.h, m.b)}.`;
      const r = !dr ? Q.valor(m, tem(), "A") : i < 2 ? Q.blefe(m, i ? "Seu projeto continua vivo." : `Você tem projeto de ${pj(C.outs)}.`, "A", C.outs, 47 - i) : Q.blefe(m, `Seu projeto de ${pj(C.outs)} não veio.`, "A");
      m.q(r, i); qs.push([m.r, r]); if (i === 2) break;
      const b = r.ops[r.i][3]; if (b) m.aposta(b); else m.passa();
    }
    m.marca(); return fecha(m, qs, "Avançado", "Mão inteira", dr ? "projeto3" : "valor3");
  }
  const com = (fn) => { for (let t = 0; ; t++) try { return fn(); } catch (e) { if (t > 80) throw e; } };
  const tipos = () => mistura(["blefe", "valor", "catch", "projeto", "semi", ...(F?.semMulti ? [] : ["multi"])]), lista = (n) => [...tipos(), ...tipos(), ...tipos()].slice(0, n), ini = ri(0, 1);
  return mistura([...lista(nM).map((t) => com(() => simples(t, "M"))), ...lista(nD).map((t) => com(() => simples(t, "D"))), ...Array.from({ length: nA }, (_, i) => com(() => avancada(i + ini)))]);
}
export { faixa, HEROI3, PAGA3, TRES, grupo, monta, P9, POSG, RK as RKG };
