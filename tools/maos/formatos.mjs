// Quizzes por formato: node tools/maos/formatos.mjs AAAA-MM-DD QUANTAS_POR_FORMATO [formato]
// Pós-flop: mesmo motor da Avaliação de moderador (conta carta a carta). Pré-flop curto e Omaha: contas feitas aqui.
// Grava maos/fx-*.json e acrescenta no fim de maos/lista.json com o campo "fmt".
import fs from "fs";import path from "path";import { fileURLToPath } from "url";
const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../.."), tmp = path.join(fs.mkdtempSync("/tmp/fx-"), "gera.mjs");
fs.copyFileSync(path.join(RAIZ, "supabase/functions/tm-prova-mod/gera.js"), tmp);
const { geraProva, forca, cat } = await import(tmp);
const rf = Math.random, ri = (a, b) => a + Math.floor(rf() * (b - a + 1)), um = (a) => a[ri(0, a.length - 1)];
const RK = "23456789TJQKA", NP = "♠♥♦♣", fc = (c) => RK[c >> 2].replace("T", "10") + NP[c & 3];
const f = (x) => String(Math.round(x * 10) / 10).replace(".", ","), pc = (x) => Math.round(100 * x) + "%", sg = (x) => { const v = Math.round(x * 10) / 10; return (v > 0 ? "+" : "") + (v === 0 ? "0" : f(v)); }, r2 = (x) => Math.round(x * 100) / 100, meio = (x) => Math.round(x * 2) / 2;
const P9 = ["UTG", "UTG+1", "MP", "LJ", "HJ", "CO", "BTN", "SB", "BB"], mesaDe = (n) => n === 3 ? ["BTN", "SB", "BB"] : P9.slice(9 - n);
const tira = (k, fora = []) => { const D = new Set(); while (D.size < k) { const c = ri(0, 51); if (!fora.includes(c)) D.add(c); } return [...D]; };

/* ---------- Ordem das 169 mãos, da mais forte para a mais fraca (chance de ganhar de uma mão qualquer) ---------- */
const todas = [];for (let a = 12; a >= 0; a--) for (let b = a; b >= 0; b--) { if (a === b) todas.push(RK[a] + RK[a]); else todas.push(RK[a] + RK[b] + "s", RK[a] + RK[b] + "o"); }
const combos = (nome) => { const a = RK.indexOf(nome[0]), b = RK.indexOf(nome[1]), L = []; for (let s = 0; s < 4; s++) for (let t = 0; t < 4; t++) if (a === b ? s < t : nome[2] === "s" ? s === t : s !== t) L.push([a * 4 + s, b * 4 + t, nome]); return L; };
const OP = path.join(RAIZ, "tools/maos/ordem169.json");let ORDEM;
if (fs.existsSync(OP)) ORDEM = JSON.parse(fs.readFileSync(OP)); else {
  ORDEM = todas.map((n) => { const h = combos(n)[0].slice(0, 2); let w = 0; for (let k = 0; k < 12000; k++) { const x = tira(7, h), b = x.slice(2), A = forca([...h, ...b]), B = forca(x); w += A > B ? 1 : A === B ? .5 : 0; } return [n, w]; }).sort((a, b) => b[1] - a[1]).map((x) => x[0]);
  fs.writeFileSync(OP, JSON.stringify(ORDEM));
}
const topo = (p, de = 0) => { const L = []; let n = 0; for (const m of ORDEM) { const k = combos(m).length; if (n >= 1326 * p) break; if (n >= 1326 * de) L.push(m); n += k; } return L; };
/* Escreve o grupo de mãos do jeito que o jogador lê: 55+, A7s+, KTo+ */
function escreve(L) {
  const T = new Set(L), o = [];let p = 12; while (p >= 0 && T.has(RK[p] + RK[p])) p--; if (p < 12) o.push(p === 11 ? "AA" : RK[p + 1] + RK[p + 1] + "+");
  for (const s of ["s", "o"]) for (let a = 12; a > 0; a--) { let b = a - 1; while (b >= 0 && T.has(RK[a] + RK[b] + s)) b--; if (b < a - 1) o.push(RK[a] + RK[b + 1] + s + (b + 1 < a - 1 ? "+" : "")); }
  return o.join(", ");
}
const equi = (h, L, N = 12000) => { const C = L.flatMap(combos).filter((c) => !h.includes(c[0]) && !h.includes(c[1])); let w = 0; for (let k = 0; k < N; k++) { const v = um(C).slice(0, 2), b = tira(5, [...h, ...v]), A = forca([...h, ...b]), B = forca([...v, ...b]); w += A > B ? 1 : A === B ? .5 : 0; } return w / N; };
const chance = (h, L) => { const C = L.flatMap(combos).filter((c) => !h.includes(c[0]) && !h.includes(c[1])); return C.length / 1225; };

/* ---------- Formatos ---------- */
const HU = (pos, papel) => papel === "abriu" ? topo(.75) : topo(.62, .1), BW = (pos, papel) => papel === "abriu" ? topo(.45) : topo(.55, .09), SP = (pos, papel, rival) => papel === "abriu" ? topo(pos === "BTN" ? .5 : .45) : pos === "BB" ? topo(rival === "SB" ? .55 : .5, .1) : topo(.25, .07);
export const FMT = {
  spin: { nome: "Spin & Go", n: [3], S: [25, 25, 22, 20], cash: false, op: 2, faixa: SP, av: 0, pre: [8, 10, 12, 14, 16] },
  sixmax: { nome: "6-max", n: [6], S: [100, 100, 150], cash: true, av: .2, pre: null },
  cash: { nome: "Cash game", n: [9, 9, 6], S: [100, 100, 150, 200], cash: true, av: .25, pre: null },
  torneio: { nome: "Torneio", n: [9, 9, 8], S: [30, 40, 50, 60, 80], cash: false, av: .15, pre: null },
  hucash: { nome: "HU cash", n: [2], S: [100, 100, 150], cash: true, op: 2.5, par: ["SB", "BB"], semTri: true, semMulti: true, faixa: HU, av: .25, pre: null },
  hutorneio: { nome: "HU torneio", n: [2], S: [20, 25, 30, 40, 50, 60], cash: false, op: 2, par: ["SB", "BB"], semTri: true, semMulti: true, faixa: HU, av: .1, pre: [6, 8, 10, 12, 15] },
  blindwar: { nome: "Blind war", n: [6, 9, 8], S: [20, 25, 30, 40, 50, 60, 80, 100], cash: false, op: 3, par: ["SB", "BB"], semTri: true, semMulti: true, faixa: BW, av: .1, pre: [5, 8, 10, 12, 15, 18] },
  short: { nome: "Short stack", n: [9, 8, 6], S: [20, 22, 25], cash: false, op: 2, av: 0, pre: [5, 7, 8, 10, 12, 14, 16, 18, 20] },
  omaha4: { nome: "Omaha 4 cartas", om: 4 }, omaha5: { nome: "Omaha 5 cartas", om: 5 }, omaha6: { nome: "Omaha 6 cartas", om: 6 },
};
const id = () => "fx-" + [...crypto.getRandomValues(new Uint8Array(8))].map((x) => x.toString(16).padStart(2, "0")).join("");
const nota = (o, esc) => { const m = Math.max(...o.map((x) => x[1])); return o.map(([t, ev, ex]) => [t, ev === m ? 10 : Math.max(0, Math.min(6, Math.round(7 - 5 * (m - ev) / esc))), (ev === m ? "Certo. " : "") + ex]); };

/* ---------- Pré-flop curto: all-in ou fold, abrindo ou por cima de um aumento ---------- */
const PERF = { comum: [1, "paga na medida certa"], paga: [1.45, "paga all-in demais"], larga: [.6, "larga demais contra all-in"] };
const base = (S, pos, n) => Math.min(.65, (pos === "BB" ? (n === 2 ? 4.2 : 3.6) : 2.3) / S); // parte das mãos com que cada um paga
function curto(F, alvo, usa) {
  for (let z = 0; z < 8000; z++) {
    const n = um(F.n), L = mesaDe(n), S = um(F.pre), ante = .1, E = S - ante, i = F.par ? 0 : null, por = !F.par && S >= 10 && rf() < .45;
    const iV = por ? ri(0, L.length - 2) : -1, iH = F.par ? L.indexOf("SB") : por ? ri(iV + 1, L.length - 1) : ri(0, L.length - 2), hero = L[iH], V = por ? L[iV] : null;
    if (!F.par && n > 3 && !por && L.length - iH > 5 && S < 9) continue;
    const h = tira(2).sort((a, b) => b - a), nm = RK[h[0] >> 2] + RK[h[1] >> 2] + (h[0] >> 2 === h[1] >> 2 ? "" : (h[0] & 3) === (h[1] & 3) ? "s" : "o"), pos = ORDEM.indexOf(nm) / 169; if (pos > (F.par ? .97 : .8) || pos < .02) continue;
    const pk = um(Object.keys(PERF)), [mul, txt] = PERF[pk], dep = L.slice(iH + 1), posto = (p) => p === "SB" ? .5 : p === "BB" ? 1 : 0, p0 = posto(hero), op = por ? 2 : 0;
    const pot0 = r2(1.5 + n * ante + (por ? op - posto(V) : 0)); let res = 1, ev = 0; const linhas = [];
    const entra = (p, R, c) => { const e = equi(h, R), P = 2 * E + pot0 - p0 - posto(p) - (p === V ? op - posto(V) : 0); const q = res * c; ev += q * (e * P - (E - p0)); res *= 1 - c; linhas.push([p, R, c, e]); };
    let abreP = 0;
    if (por) { for (const p of dep) { const R = topo(.05); entra(p, R, chance(h, R)); } const a = ["SB", "BTN", "CO"].includes(V) ? (n === 3 ? .5 : .4) : ["HJ", "LJ"].includes(V) ? .24 : .16; abreP = a; const y = Math.min(a * .9, a * Math.min(.85, (.5 + 2 / S) * mul)), A = topo(a), Y = topo(y); entra(V, Y, chance(h, Y) / chance(h, A)); }
    else for (const p of dep) { const R = topo(Math.min(.62, base(S, p, n) * mul)); entra(p, R, chance(h, R)); }
    ev += res * pot0; const d = Math.abs(ev); if (alvo === "Médio" ? d < .5 || d > 2.5 : d < .15 || d > .5) continue;
    const lado = ev > 0 ? "a" : "f"; if ((usa[lado] || 0) > (usa[lado === "a" ? "f" : "a"] || 0) + 1 && z < 2500) continue; const ch = hero + (V || "") + S + pk; if (usa[ch] && z < 2500) continue;
    usa[lado] = (usa[lado] || 0) + 1; usa[ch] = 1;
    const ac = L.slice(0, iH).map((p) => p === V ? { p, a: "raise", to: op } : { p, a: "fold" }); ac.push({ p: hero, a: "pensa" });
    const rival = V || (dep.length === 1 ? dep[0] : "os " + dep.length + " depois"), hist = V ? `O ${V} aumenta para 2 bb, e você fala no ${hero}.` : n === 2 ? "Você está no small blind (botão) e fala primeiro." : `Todos largam até você, no ${hero}.`;
    const quem = V ? `O ${V} ${txt}.` : dep.length === 1 ? `O ${dep[0]} ${txt}.` : `Quem fala depois ${txt}.`;
    const det = V ? `O ${V} aumenta com ${pc(abreP)} das mãos. Contra all-in, ele paga com: ${escreve(linhas.at(-1)[1])}.${dep.length ? ` Quem fala depois de você só paga com: ${escreve(linhas[0][1])}.` : ""}` : linhas.map((l) => `• ${l[0]} paga com ${pc(l[2])} das mãos: ${escreve(l[1])}`).join("\n");
    const soma = linhas.reduce((s, l) => s + l[2] * l[3], 0) / linhas.reduce((s, l) => s + l[2], 0);
    const por2 = `Todos largam ${pc(res)} das vezes, e você leva ${f(pot0)} bb sem mostrar. Quando alguém paga, você ganha ${pc(soma)} das vezes. Resultado médio: ${sg(ev)} bb.`;
    return { id: id(), tipo: V ? "reshove" : "push", rival, nivel: alvo, rua: "Pré-flop", mesa: `${F.nome} · ${n === 2 ? "1 contra 1" : `Mesa de ${n}`} · ${S} bb`, jogadores: n, stacks: { "*": S }, blinds: [.5, 1], ante, hero, cartas: h.map(fc), acoes: ac, board: [],
      pergunta: `${hist}\nTodos têm ${S} bb. Pote de ${f(pot0)} bb.\n${quem}\nAll-in ou fold?\nO que você faz?`, detalhe: det + "\nA conta é em fichas, sem o peso do prêmio (ICM).",
      opcoes: nota([["Foldar", 0, ev > 0 ? `Você não perde mais nada, mas deixa de ganhar. All-in: ${por2}` : `Você guarda as fichas para uma situação melhor. All-in daria prejuízo: ${por2}`], [`All-in de ${f(S)} bb`, ev, por2]], .6) };
  }
  throw new Error("curto sem números");
}

/* ---------- Omaha: valem exatamente 2 cartas da mão e 3 da mesa ---------- */
const pares = (n) => { const o = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) o.push([i, j]); return o; }, PAR = { 4: pares(4), 5: pares(5), 6: pares(6) }, TRI = { 3: [[0, 1, 2]], 4: [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]], 5: pares(5).map(([a, b]) => [0, 1, 2, 3, 4].filter((x) => x !== a && x !== b)) };
export const melhor = (h, b) => { let m = -1; for (const [i, j] of PAR[h.length]) for (const [x, y, z] of TRI[b.length]) { const v = forca([h[i], h[j], b[x], b[y], b[z]]); if (v > m) m = v; } return m; };
const CAT = ["carta alta", "um par", "dois pares", "trinca", "sequência", "flush", "full house", "quadra", "straight flush"];
const usadas = (h, b) => { const m = melhor(h, b); for (const [i, j] of PAR[h.length]) for (const t of TRI[b.length]) if (forca([h[i], h[j], ...t.map((x) => b[x])]) === m) return [[h[i], h[j]], t.map((x) => b[x])]; };
const vilOm = (k, b, fora, min, N) => { const o = []; for (let t = 0; o.length < N && t < N * 60; t++) { const v = tira(k, [...fora, ...b]), x = melhor(v, b); if (cat(x) >= min) o.push([v, x]); } return o; };
function omaha(F, alvo, usa) {
  const k = F.om, quero = um(alvo === "Médio" ? ["regra", "draw", "river"] : ["draw", "river", "draw"]);
  for (let z = 0; z < 6000; z++) {
    const L = mesaDe(6), i = ri(0, 4), j = ri(i + 1, 5), A = L[i], B = L[j], hAbre = rf() < .5, hero = hAbre ? A : B, V = hAbre ? B : A, ch = quero + A + B; if (usa[ch] && z < 3000) continue;
    const D = tira(k + 5), h = D.slice(0, k).sort((a, b) => b - a), b = D.slice(k), op = 3.5, P = r2(op * 2 + (A === "SB" || B === "SB" ? 0 : .5) + (A === "BB" || B === "BB" ? 0 : 1)), ordem = ["SB", "BB", "LJ", "HJ", "CO", "BTN"], vPrim = ordem.indexOf(V) < ordem.indexOf(hero);
    if (new Set(h.map((x) => x >> 2)).size < k - 1 || h.filter((x) => x >> 2 >= 6).length < (k === 4 ? 3 : 4)) continue; // só mãos que alguém joga
    const ac = L.map((p) => p === A ? { p, a: "raise", to: op } : p === B ? { p, a: "call" } : { p, a: "fold" }), rua = (n) => ac.push({ rua: ["Flop", "Turn", "River"][n], cartas: (n ? [b[2 + n]] : b.slice(0, 3)).map(fc) }), check = () => { const [x, y] = vPrim ? [V, hero] : [hero, V]; ac.push({ p: x, a: "check" }, { p: y, a: "check" }); };
    const hist = hAbre ? `Você abriu no ${A}, e o ${B} pagou.` : `O ${A} abriu, e você pagou no ${B}.`, R = { id: id(), rival: V, nivel: alvo, mesa: `${F.nome} · Mesa de 6 · 100 bb`, jogadores: 6, stacks: { "*": 100 }, blinds: [.5, 1], ante: 0, hero, cartas: h.map(fc), acoes: ac, board: [] };
    if (quero === "regra") {
      const v = cat(melhor(h, b)), falsa = cat(forca7(h, b)); if (falsa <= v || v < 1 || falsa < 4 || v > 4) continue;
      rua(0); check(); rua(1); check(); rua(2); ac.push({ p: hero, a: "pensa" }); usa[ch] = 1; const [a, m] = usadas(h, b), ops = [v, falsa, ...[2, 3, 1, 4, 5, 6].filter((x) => x !== v && x !== falsa).slice(0, 2)].sort((x, y) => x - y);
      return { ...R, tipo: "regra", rua: "River", pergunta: `${hist}\nNinguém apostou até o river.\nNo Omaha, você usa 2 cartas da mão e 3 da mesa.\nQual é a sua mão de verdade?`, detalhe: "", opcoes: ops.map((x) => [CAT[x][0].toUpperCase() + CAT[x].slice(1), x === v ? 10 : 0, x === v ? `Certo. Você usa ${a.map(fc).join(" ")} da mão com ${m.map(fc).join(" ")} da mesa.` : x === falsa ? `Parece, mas não vale: para ter ${CAT[x]}, você teria de usar 1, 3 ou 4 cartas da mão. São sempre 2.` : `Não dá para montar ${CAT[x]} com 2 cartas da sua mão como a sua melhor mão.`]) };
    }
    const n = quero === "draw" ? 4 : 5, mesa = b.slice(0, n), eu = melhor(h, mesa), c = cat(eu); if (quero === "draw" ? c > 2 : c < 2 || c > 5) continue;
    const min = quero === "draw" ? um([2, 2, 3]) : um([2, 3]), ap = um(quero === "draw" ? [.5, .75, 1] : [.5, .75, 1]), ap2 = meio(P * ap);
    if (quero === "draw") { let o = 0; for (let x = 0; x < 52; x++) if (!h.includes(x) && !mesa.includes(x) && cat(melhor(h, [...mesa, x])) >= 4) o++; if (o < 7) continue; R.outs = o; }
    const ras = vilOm(k, mesa, h, min, 250), eq1 = (W) => { let w = 0; for (const [v, x] of W) { if (n === 5) w += eu > x ? 1 : eu === x ? .5 : 0; else { const c5 = tira(1, [...h, ...mesa, ...v]), t = [...mesa, ...c5], a = melhor(h, t), y = melhor(v, t); w += a > y ? 1 : a === y ? .5 : 0; } } return w / W.length; };
    if (ras.length < 200) continue; const pr = ap2 / (P + 2 * ap2), rapido = eq1(ras); if (Math.abs(rapido - pr) < .02 || rapido > .85 || rapido < .08) continue;
    const W = vilOm(k, mesa, h, min, 4000), e = eq1(W), al = meio(P + 3 * ap2), ev = e * (P + ap2) - (1 - e) * ap2, evR = e * (P + al) - (1 - e) * al, o = [0, ev, evR].sort((a, b) => b - a), dif = (o[0] - o[1]) / P; if (alvo === "Médio" ? dif < .2 : dif < .07 || dif > .25) continue;
    const q = { 0: "f", [ev]: "c", [evR]: "r" }[o[0]]; if ((usa["r" + q] || 0) > Math.min(usa.rf || 0, usa.rc || 0) + 1 && z < 4500) continue; usa["r" + q] = (usa["r" + q] || 0) + 1; usa[ch] = 1;
    const cont = {}; for (const [, x] of W) cont[cat(x)] = (cont[cat(x)] || 0) + 1;
    rua(0); check(); rua(1); if (n === 5) { check(); rua(2); } if (!vPrim) ac.push({ p: hero, a: "check" }); ac.push({ p: V, a: "bet", to: ap2 }, { p: hero, a: "pensa" });
    const { outs, ...R2 } = R, cm = CAT[c];
    return { ...R2, tipo: quero === "draw" ? "omdraw" : "omriver", rua: n === 4 ? "Turn" : "River", pergunta: `${hist}\n${quero === "draw" ? `Você tem ${cm}, com projeto: ${outs} cartas completam sequência ou melhor.` : `Você tem ${cm}.`}\nPote de ${f(P)} bb. Ele aposta ${f(ap2)} bb (${pc(ap)} do pote).\nEle só aposta com ${CAT[min]} ou melhor, e paga qualquer aumento.\nO que você faz?`,
      detalhe: `O que ele tem quando aposta:\n${Object.entries(cont).filter(([, x]) => x / W.length >= .01).map(([g, x]) => `• ${CAT[g]}: ${pc(x / W.length)}`).join("\n")}\nA conta considera só o dinheiro desta aposta.`,
      opcoes: nota([["Foldar", 0, `Você não perde mais nada. ${o[0] === 0 ? `Pagar daria ${sg(ev)} bb: você ganha só ${pc(e)} das vezes e precisa de ${pc(pr)}.` : "Resultado médio: 0."}`], [`Pagar ${f(ap2)} bb (${pc(ap)} do pote)`, ev, `Você ganha ${pc(e)} das vezes${quero === "draw" ? ", já sem contar as cartas que te ajudam mas ajudam mais a ele" : ""}. Para pagar, precisa de ${pc(pr)}. Resultado médio: ${sg(ev)} bb.`], [`Aumentar o pote: ${f(al)} bb`, evR, `Ele paga sempre. Só vale se você ganhar mais da metade das vezes, e você ganha ${pc(e)}. Resultado médio: ${sg(evR)} bb.`]], P * .5) };
  }
  throw new Error("omaha sem números");
}
/* A mão "falsa": a melhor usando quantas cartas quiser, como se fosse Hold'em */
function forca7(h, b) { let m = -1; const c = [...h, ...b], n = c.length; for (let a = 0; a < n; a++) for (let d = a + 1; d < n; d++) for (let e = d + 1; e < n; e++) for (let g = e + 1; g < n; g++) for (let i = g + 1; i < n; i++) { const v = forca([c[a], c[d], c[e], c[g], c[i]]); if (v > m) m = v; } return m; }

const TIT = { blefe: "o projeto não veio, e agora?", valor: "quanto apostar por valor?", catch: "pagar ou largar no river?", projeto: "projeto contra aposta no turn", semi: "vale apostar com projeto?", multi: "apostar contra dois?", projeto3: "três decisões com projeto", valor3: "três decisões com mão forte", push: "all-in ou fold?", reshove: "all-in por cima do aumento?", regra: "qual é a sua mão?", omdraw: "o projeto paga a conta?", omriver: "sua mão é boa o bastante?" };
const COM = { blefe: "No blefe, pergunte primeiro: que mãos ele larga? Se são poucas, dar check é a melhor jogada.", valor: "Aposta de valor só é boa quando mais mãos piores do que melhores pagam.", catch: "Para pagar, compare duas coisas: quantas vezes você ganha e o preço da aposta.", projeto: "Com projeto, some três coisas: a chance de melhorar, o que você ainda ganha depois e as mãos que ele larga.", semi: "Apostar com projeto ganha de dois jeitos: quando ele larga agora e quando a sua carta vem.", multi: "Contra dois, os dois precisam largar. Por isso, blefe contra mais gente funciona menos.", push: "Com poucas fichas, o all-in ganha de dois jeitos: quando todos largam e quando você ganha a mão. Quanto mais gente falta falar, mais forte a sua mão precisa ser.", reshove: "All-in por cima só funciona se quem aumentou larga bastante. Quanto mais ele paga, mais forte a sua mão precisa ser.", regra: "No Omaha, são sempre 2 cartas da mão e 3 da mesa. Nem mais, nem menos.", omdraw: "No Omaha, muita carta parece boa. Tire da conta as que dobram a mesa ou dão uma mão maior para ele.", omriver: "No Omaha, todo mundo tem mais combinações. Mão que é ótima no Hold'em vira só uma mão média." };
COM.projeto3 = COM.semi; COM.valor3 = COM.valor;
const junta = (q) => q.detalhe ? q.pergunta.replace("\nO que você faz?", "\n" + q.detalhe + "\nO que você faz?") : q.pergunta;
const cls = (c) => { const [a, b] = c.map((x) => x.slice(0, -1).replace("10", "T")), o = RK.indexOf(a) >= RK.indexOf(b) ? a + b : b + a; return a === b ? a + a : o + (c[0].slice(-1) === c[1].slice(-1) ? "s" : "o"); };
const SO = process.argv[4], N = +process.argv[3], DATA = process.argv[2];
if (/^\d{4}-\d\d-\d\d$/.test(DATA || "")) {
  if (!(N > 0 && N <= 60)) throw "Uso: node formatos.mjs AAAA-MM-DD QUANTAS [formato]";
  const LP = path.join(RAIZ, "maos/lista.json"), lista = JSON.parse(fs.readFileSync(LP, "utf8")), tit = new Set(lista.map((x) => x.titulo)), novas = [], salva = (novas) => {
    const cru = fs.readFileSync(LP, "utf8").replace(/\s*\]\s*$/, "");fs.writeFileSync(LP, cru + "," + novas.map((x) => "\n " + JSON.stringify(x)).join(",") + "\n]\n");JSON.parse(fs.readFileSync(LP, "utf8")); };
  for (const key of SO ? [SO] : Object.keys(FMT)) {
    const F = FMT[key], usa = {}, H = [], meta = { "Avançado": Math.round(N * (F.av || 0)) }, bota = (h) => {
      const om = F.om, titulo = `${F.nome}${om ? "" : `, ${h.stacks["*"]} bb`}: ${om ? h.cartas.join(" ") : cls(h.cartas)} no ${h.hero}${h.tipo === "regra" ? "" : ` contra ${h.rival}`}, ${TIT[h.tipo]}`; if (tit.has(titulo)) return; tit.add(titulo);
      const { tipo, rival, detalhe, ...d } = h, m = { ...d, id: "fx-" + h.id.split("-")[1], fmt: key, titulo, data: DATA, mesa: h.mesa + ` · Nível ${h.nivel.toLowerCase()}` };
      if (h.perguntas) m.perguntas = h.perguntas.map(({ detalhe: _, ...q }, i) => ({ ...q, pergunta: junta(h.perguntas[i]), comentario: COM[tipo] })); else { m.pergunta = junta(h); m.comentario = COM[tipo]; }
      H.push(m); };
    if (F.om) for (let i = 0; H.length < N; i++) bota(omaha(F, i % 2 ? "Difícil" : "Médio", usa));
    else {
      const nP = F.pre ? Math.round(N * (key === "short" ? .6 : .45)) : 0; for (let i = 0; H.length < nP; i++) bota(curto(F, i % 2 ? "Difícil" : "Médio", usa));
      const q = { "Avançado": meta["Avançado"] }, rest = N - nP - q["Avançado"]; q["Médio"] = Math.ceil(rest / 2); q["Difícil"] = rest - q["Médio"];
      for (let z = 0; z < 60 && H.length < N; z++) for (const h of geraProva(q["Médio"] ? 5 : 0, q["Difícil"] ? 5 : 0, q["Avançado"] ? 1 : 0, F)) if (q[h.nivel] > 0) { const a = H.length; bota(h); if (H.length > a) q[h.nivel]--; }
    }
    // mistura os tipos para a prova de 5 não ficar só com um
    for (let i = H.length - 1; i > 0; i--) { const j = ri(0, i); [H[i], H[j]] = [H[j], H[i]]; }
    for (const m of H) { fs.writeFileSync(path.join(RAIZ, "maos", m.id + ".json"), JSON.stringify(m, null, 1)); novas.push({ id: m.id, titulo: m.titulo, pergunta: m.perguntas ? m.pergunta : m.pergunta.split("\n").slice(0, 2).join(" "), nivel: m.nivel, data: DATA, rua: m.rua, fmt: key }); }
    salva(novas.splice(0)); console.log(key, H.length, JSON.stringify(H.reduce((o, m) => { const k = m.nivel[0] + " " + m.rua; o[k] = (o[k] || 0) + 1; return o; }, {})));
  }
}
