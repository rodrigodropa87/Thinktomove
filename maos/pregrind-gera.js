// Pré-grind: monta, no aparelho da pessoa, uma sessão inédita para o jogo que ela vai jogar.
// Pós-flop, all-in curto e Omaha vêm do núcleo. Aqui ficam o aquecimento, o KO e as contas de prêmio (ICM).
import { cinco } from "./cinco.js";
import { tamanho } from "../supabase/functions/tm-prova-mod/gera.js";
import { geraProva, forca, cat, ri, um, RK, fc, f, pc, sg, r2, meio, mesaDe, tira, topo, escreve, equi, chance, curto, omaha, HU, BW as FBW, SP, nota, TIT, COM, junta, CAT, ORDEM } from "./formatos-nucleo.js";

const rf = Math.random, mistura = (a) => { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = ri(0, i); [x[i], x[j]] = [x[j], x[i]]; } return x; };
const POSF = ["SB", "BB", "UTG", "UTG+1", "MP", "LJ", "HJ", "CO", "BTN"];
const nomeMao = (h) => { const [a, b] = [...h].sort((x, y) => y - x); return RK[a >> 2] + RK[b >> 2] + (a >> 2 === b >> 2 ? "" : (a & 3) === (b & 3) ? "s" : "o"); };
const maoBoa = (lim = 75, fora = []) => { for (;;) { const h = tira(2, fora).sort((a, b) => b - a); const n = nomeMao(h); if (ORDEM.indexOf(n) < lim && (n[2] !== "o" || h[1] >> 2 >= 8)) return h; } };
/* Opções de conta: a certa e os erros mais comuns, sem duas parecidas */
const opcoesConta = (certa, erros, porque, fmt, dist = 3) => {
  const L = [[certa, 10, "Certo. " + porque]];
  for (const [v, ex] of erros) if (L.length < 4 && v > 0 && L.every((x) => Math.abs(x[0] - v) >= dist)) L.push([v, 0, ex]);
  return L.length < 3 ? null : L.map(([v, p, ex]) => [fmt(v), p, ex]);
};

/* ---------- Aquecimento: contas rápidas, com uma mão na mesa ---------- */
function cena(F, h, b, nRuas) {
  const om = h.length > 2, n = om ? 6 : um(F.n), S = um(F.S), ante = F.cash || om ? 0 : .1, L = mesaDe(n), i = ri(0, L.length - 2), j = ri(i + 1, L.length - 1), A = L[i], B = L[j], op = om ? 3.5 : F.op || tamanho(A, S, F.cash, n), eu = rf() < .5, hero = eu ? A : B, V = eu ? B : A;
  const ordem = n === 2 ? ["BB", "SB"] : POSF, antes = ordem.indexOf(V) < ordem.indexOf(hero), dentro = [A, B];
  const ac = L.map((p) => p === A ? { p, a: "raise", to: op } : p === B ? { p, a: "call" } : { p, a: "fold" }), pot = r2(n * ante + 2 * op + (dentro.includes("SB") ? 0 : .5) + (dentro.includes("BB") ? 0 : 1));
  for (let r = 0; r < nRuas; r++) { ac.push({ rua: ["Flop", "Turn", "River"][r], cartas: (r ? [b[2 + r]] : b.slice(0, 3)).map(fc) }); if (r < nRuas - 1) { const [x, y] = antes ? [V, hero] : [hero, V]; ac.push({ p: x, a: "check" }, { p: y, a: "check" }); } }
  const base = { rival: V, nivel: "Médio", rua: ["Flop", "Turn", "River"][nRuas - 1], mesa: `${F.nome} · ${n === 2 ? "1 contra 1" : `Mesa de ${n}`} · ${S} bb`, jogadores: n, stacks: { "*": S }, blinds: [.5, 1], ante, hero, cartas: h.map(fc), acoes: ac, board: [], detalhe: "" };
  return { base, ac, pot, hero, V, antes, S, pensa: () => { if (antes) ac.push({ p: V, a: "check" }); ac.push({ p: hero, a: "pensa" }); }, aposta: (x) => { if (!antes) ac.push({ p: hero, a: "check" }); ac.push({ p: V, a: "bet", to: x }, { p: hero, a: "pensa" }); } };
}
const cartasDe = (F, nb) => { if (F.om) { const D = tira(F.om + nb); return [D.slice(0, F.om).sort((a, b) => b - a), D.slice(F.om)]; } const h = maoBoa(); return [h, tira(nb, h)]; };
const AQ = {
  preco(F) { const [h, b] = cartasDe(F, 5), r = ri(2, 3), c = cena(F, h, b, r), t = um([.25, .33, .5, .67, .75, 1, 1.5]), x = meio(c.pot * t), P = c.pot; c.aposta(x);
    const q = Math.round(100 * x / (P + 2 * x)), o = opcoesConta(q, mistura([[Math.round(100 * x / (P + x)), "Faltou somar o seu próprio call no pote final."], [Math.round(100 * x / P), "Isso é o tamanho da aposta em relação ao pote, não a chance que você precisa."], [Math.round(50 * x / (P + 2 * x)), "É pouco: com essa chance, o call perde dinheiro."], [q + 12, "É mais do que você precisa. Assim você larga mãos que dão lucro."]]), `Divida o call pelo pote final: ${f(x)} ÷ (${f(P)} + ${f(x)} + ${f(x)}) = ${q}%.`, (v) => v + "%");
    return o && { ...c.base, tipo: "preco", pergunta: `Pote de ${f(P)} bb. Ele aposta ${f(x)} bb.\nVocê pensa em pagar.\nQuantos % das vezes você precisa ganhar para o call se pagar?`, opcoes: o }; },
  furo(F) { const [h, b] = cartasDe(F, 5), r = ri(1, 3), c = cena(F, h, b, r), P = c.pot, x = meio(P * um([.33, .5, .67, 1, 1.5])); c.pensa();
    const q = Math.round(100 * x / (P + x)), o = opcoesConta(q, mistura([[Math.round(100 * x / (P + 2 * x)), "Essa é a conta de quem paga. Quem blefa divide só pelo pote mais a aposta."], [Math.round(100 * P / (P + x)), "Está invertido: você dividiu o pote, e não a aposta."], [Math.round(100 * x / P), "Faltou somar a aposta ao pote."], [q + 15, "É mais do que precisa. Assim você deixa de fazer blefes que dão lucro."]]), `Divida a aposta pelo pote com ela dentro: ${f(x)} ÷ (${f(P)} + ${f(x)}) = ${q}%.`, (v) => v + "%");
    return o && { ...c.base, tipo: "furo", pergunta: `Pote de ${f(P)} bb. Você pensa em blefar ${f(x)} bb.\nSe ele pagar, você perde a aposta.\nQuantos % das vezes ele precisa largar para o blefe empatar?`, opcoes: o }; },
  outs(F) { const alvo = um([4, 8, 9, 12, 15]); for (let z = 0; z < 40000; z++) { const h = maoBoa(95), b = tira(3, h), k = cat(forca([...h, ...b])); if (k > 0) continue; let fl = 0, sq = 0; for (let x = 0; x < 52; x++) { if (h.includes(x) || b.includes(x)) continue; const g = cat(forca([...h, ...b, x])); if (g === 5 || g === 8) fl++; else if (g === 4) sq++; } if (fl + sq !== alvo) continue;
      const c = cena(F, h, b, 1); c.pensa(); const o = opcoesConta(alvo, mistura([4, 8, 9, 12, 15].filter((x) => x !== alvo)).map((v) => [v, v > alvo ? "Contou cartas a mais." : "Faltou contar cartas."]), `${fl ? `${fl} cartas fecham o flush` : ""}${fl && sq ? " e mais " : ""}${sq ? `${sq} fecham a sequência${fl ? ", sem repetir as do flush" : ""}` : ""}. Total: ${alvo}.`, (v) => v + " cartas", 1);
      return { ...c.base, tipo: "outs", pergunta: `Você está no flop, sem par.\nQuantas cartas do baralho completam a sua sequência ou o seu flush?`, opcoes: o }; } },
  chance(F) { const m = AQ.outs(F), n = +m.opcoes.find((o) => o[1] === 10)[0].split(" ")[0], dois = rf() < .5, q = Math.round(100 * (dois ? 1 - (47 - n) * (46 - n) / (47 * 46) : n / 47)), outro = Math.round(100 * (dois ? n / 47 : 1 - (47 - n) * (46 - n) / (47 * 46)));
    const o = opcoesConta(q, mistura([[outro, dois ? "Essa é a chance só no turn. Ainda falta o river." : "Essa é a chance com duas cartas por vir. A pergunta é só sobre o turn."], [q + 14, "É mais do que a conta dá."], [Math.max(2, q - 9), "É menos do que a conta dá."], [q + 27, "É bem mais do que a conta dá."]]), dois ? `Duas cartas por vir: multiplique por 4 e tire um pouco quando passar de 8 cartas. Conta exata: ${q}%.` : `Uma carta por vir: multiplique por 2. ${n} × 2 = ${n * 2}. Conta exata: ${q}%.`, (v) => v + "%", 4);
    return o && { ...m, tipo: "chance", pergunta: `Você está no flop. ${n} cartas completam o seu projeto.\nQual é a chance de ele vir ${dois ? "até o river (duas cartas)" : "já no turn (uma carta)"}?`, opcoes: o }; },
  combos(F) { const h = maoBoa(60), b = tira(3, h), c = cena(F, h, b, 1), vis = [...h, ...b], livre = (r) => 4 - vis.filter((x) => x >> 2 === r).length, par = rf() < .5, x = vis[ri(0, 4)] >> 2, A = RK[x].replace("T", "10"); c.pensa(); let q, nm, ex, er;
    if (par) { const l = livre(x); if (l < 2) return null; q = l * (l - 1) / 2; nm = `um par de ${A} na mão (${A}${A})`; ex = `Sobraram ${l} cartas ${A} no baralho. Com ${l} cartas, dá para formar ${q} ${q === 1 ? "par" : "pares"}.`; er = [6, 3, 1, 12, 4]; }
    else { const y = um([12, 11, 10, 9].filter((r) => r !== x)), l = livre(x), w = livre(y), [m1, m2] = x > y ? [x, y] : [y, x]; q = l * w; nm = `${RK[m1].replace("T", "10")}${RK[m2].replace("T", "10")} (de qualquer naipe)`; ex = `Sobraram ${l} cartas ${A} e ${w} cartas ${RK[y].replace("T", "10")}. ${l} × ${w} = ${q}.`; er = [16, 12, 9, 8, 6, 4]; }
    return { ...c.base, tipo: "combos", pergunta: `Olhe as suas cartas e a mesa.\nDe quantos jeitos ele ainda pode ter ${nm}?`, opcoes: opcoesConta(q, mistura(er.filter((v) => v !== q)).map((v) => [v, "Tire da conta as cartas que você já está vendo, na sua mão e na mesa."]), ex, (v) => v + (v === 1 ? " jeito" : " jeitos"), 1) }; },
  nuts(F) { for (let z = 0; z < 60; z++) { const [h, b] = cartasDe(F, 5), nr = ri(1, 3), m = b.slice(0, 2 + nr); let best = -1, quem; const T = []; for (let i = 0; i < m.length; i++) for (let j = i + 1; j < m.length; j++) for (let k = j + 1; k < m.length; k++) T.push([m[i], m[j], m[k]]); for (let x = 0; x < 52; x++) for (let y = 0; y < x; y++) { if ([x, y].some((c) => h.includes(c) || m.includes(c))) continue; const v = F.om ? Math.max(...T.map((t) => forca([x, y, ...t]))) : forca([x, y, ...m]); if (v > best) { best = v; quem = [x, y]; } }
      const k = cat(best); if (k < 3 || (k === 3 && rf() < .5)) continue; const c = cena(F, h, b, nr); c.pensa(); const o = mistura([2, 3, 4, 5, 6, 7, 8].filter((x) => x !== k && Math.abs(x - k) <= 3)).slice(0, 3);
      return { ...c.base, tipo: "nuts", pergunta: `Olhe só para a mesa${F.om ? ". No Omaha, são 2 cartas da mão e 3 da mesa" : ""}.\nQual é a mão mais forte que ele pode ter agora?`, opcoes: [k, ...o].sort((a, b) => a - b).map((x) => [CAT[x][0].toUpperCase() + CAT[x].slice(1), x === k ? 10 : 0, x === k ? `Certo. Com ${quem.map(fc).join(" ")}, ele fecha ${CAT[k]}. Nada ganha disso aqui.` : x > k ? `Esta mesa não permite ${CAT[x]} com as cartas que sobram.` : `Dá para ter ${CAT[x]}, mas existe mão mais forte: ${CAT[k]}.`]) }; } return null; },
  regra(F) { return omaha({ ...F, quero: "regra" }, "Médio", {}); },
};

/* ---------- Prêmios: quanto vale cada pilha de fichas (ICM) ---------- */
export function icm(S, P) {
  const vivos = S.map((s, i) => [s, i]).filter((x) => x[0] > 1e-9), E = S.map(() => P[vivos.length] || 0), tot = vivos.reduce((a, x) => a + x[0], 0), v = vivos.map(() => 0);
  const anda = (usa, sobra, k, p) => { if (k >= vivos.length || k >= P.length) return; for (let i = 0; i < vivos.length; i++) if (!(usa >> i & 1)) { const q = p * vivos[i][0] / sobra; v[i] += q * P[k]; anda(usa | 1 << i, sobra - vivos[i][0], k + 1, q); } };
  anda(0, tot, 0, 1); vivos.forEach((x, i) => E[x[1]] = v[i]); return E;
}
const ABRE = { UTG: .12, "UTG+1": .13, MP: .15, LJ: .18, HJ: .23, CO: .3, BTN: .42, SB: .55 };
const atira = (p, S) => Math.min(.75, ABRE[p] * Math.sqrt(10 / S));
const posto = (p) => p === "SB" ? .5 : p === "BB" ? 1 : 0;
const MESAS = { bolha: [[4, [50, 30, 20], "Sobraram 4 jogadores, e 3 ganham prêmio: 50%, 30% e 20%. Quem sair agora não ganha nada."]], final: [[5, [40, 25, 16, 11, 8], "Mesa final com 5 jogadores. Os prêmios são 40%, 25%, 16%, 11% e 8%."], [6, [36, 23, 16, 11, 8, 6], "Mesa final com 6 jogadores. Os prêmios são 36%, 23%, 16%, 11%, 8% e 6%."]] };
const pctp = (x) => (Math.round(x * 10) / 10 > 0 ? "+" : "") + String(Math.round(x * 10) / 10).replace(".", ",") + "%";
function premio(F, alvo, usa, onde, jeito) {
  const [n, P, hist] = um(MESAS[onde]), L = mesaDe(n), a = .1;
  for (let z = 0; z < 4000; z++) {
    const S = {}; L.forEach((p) => S[p] = um([4, 6, 7, 8, 9, 10, 11, 12, 14, 15, 18, 20, 24, 28]));
    const v = L.map((p) => S[p]), val = (o) => icm(L.map((p) => o[p] ?? S[p] - a - posto(p)), P), h = tira(2).sort((x, y) => y - x), mao = nomeMao(h), ch = jeito + mao; if (usa[ch]) continue;
    const filas = L.map((p) => `• ${p}: ${f(S[p])} bb`).join("\n"); let hero, V, ev, ac, q, d, ops, W;
    if (jeito === "pagar") {
      const i = ri(0, n - 2), j = ri(i + 1, n - 1); V = L[i]; hero = L[j]; if (hero === "BB" && rf() < .5 || S[V] > 22) continue; if (ORDEM.indexOf(mao) > 70 || ORDEM.indexOf(mao) < 1) continue;
      const E = Math.min(S[V], S[hero]) - a, morto = n * a + L.reduce((s, p) => s + (p === V || p === hero ? 0 : posto(p)), 0), R = topo(atira(V, S[V])), k = L.indexOf(hero);
      const larga = val({ [V]: S[V] - a + morto + posto(hero) })[k], ganha = val({ [hero]: S[hero] - a + E + morto, [V]: S[V] - a - E })[k], perde = val({ [hero]: S[hero] - a - E, [V]: S[V] - a + E + morto })[k], prec = (larga - perde) / (ganha - perde), soF = (E - posto(hero)) / (2 * E + morto);
      const grosso = equi(h, R, 500); ev = grosso * ganha + (1 - grosso) * perde - larga; if (Math.abs(ev) > 9 || Math.abs(ev) < .1) continue; const e = equi(h, R, 12000); ev = e * ganha + (1 - e) * perde - larga; if (alvo === "Médio" ? Math.abs(ev) < 1 || Math.abs(ev) > 7 : Math.abs(ev) < .3 || Math.abs(ev) > 1) continue;
      const lado = ev > 0 ? "s" : "n"; if ((usa[lado] || 0) > (usa[lado === "s" ? "n" : "s"] || 0) && z < 2500) continue; usa[lado] = (usa[lado] || 0) + 1;
      ac = L.slice(0, k).map((p) => p === V ? { p, a: "allin" } : { p, a: "fold" }); ac.push({ p: hero, a: "pensa" });
      q = `${hist}\nO ${V} vai all-in com ${f(S[V])} bb. Você está no ${hero}, com ${f(S[hero])} bb.\nEle faz isso com ${pc(atira(V, S[V]))} das mãos: ${escreve(R)}.\nFichas de cada um:\n${filas}\nO que você faz?`;
      const conta = `Só pelas fichas, bastaria ganhar ${pc(soF)} das vezes. Contando os prêmios, precisa de ${pc(prec)}. Você ganha ${pc(e)}.`;
      ops = nota([["Foldar", 0, `${conta} ${ev > 0 ? "Largar aqui deixa prêmio na mesa." : `Pagar mudaria a sua parte em ${pctp(ev)} do total de prêmios.`}`], ["Pagar o all-in", ev, `${conta} Na média, pagar muda a sua parte em ${pctp(ev)} do total de prêmios.`]], 1.5);
      d = "A conta considera que quem fala depois de você larga.";
    } else {
      const i = ri(0, n - 2); hero = L[i]; if (S[hero] > 16 || ORDEM.indexOf(mao) > 135) continue; const dep = L.slice(i + 1), k = i, base = val({})[k]; let res = 1; ev = 0; const lin = [];
      const pt = n * a + 1.5; for (const p of dep) { const E = Math.min(S[p], S[hero]) - a, R = topo(Math.min(.5, (p === "BB" ? 3.2 : 2) / Math.min(S[p], S[hero]))), c = chance(h, R), e = equi(h, R, 1500), morto = n * a + L.reduce((s, x) => s + (x === p || x === hero ? 0 : posto(x)), 0); const g = val({ [hero]: S[hero] - a + E + morto, [p]: S[p] - a - E })[k], l = val({ [hero]: S[hero] - a - E, [p]: S[p] - a + E + morto })[k]; ev += res * c * (e * g + (1 - e) * l); lin.push([p, R, c, e]); res *= 1 - c; }
      ev += res * val({ [hero]: S[hero] - a - posto(hero) + pt })[k]; ev -= val({ BB: S.BB - a - 1 + pt })[k];
      if (alvo === "Médio" ? Math.abs(ev) < .8 || Math.abs(ev) > 5 : Math.abs(ev) < .25 || Math.abs(ev) > .8) continue; const lado = ev > 0 ? "s" : "n"; if ((usa[lado] || 0) > (usa[lado === "s" ? "n" : "s"] || 0) && z < 2500) continue; usa[lado] = (usa[lado] || 0) + 1;
      V = dep.length > 1 ? "quem fala depois" : "o " + dep[0]; ac = L.slice(0, i).map((p) => ({ p, a: "fold" })); ac.push({ p: hero, a: "pensa" });
      q = `${hist}\n${i ? "Todos largam até você" : "Você fala primeiro"}, no ${hero}, com ${f(S[hero])} bb.\nFichas de cada um:\n${filas}\nQuem paga o seu all-in:\n${lin.map((l) => `• ${l[0]}: ${pc(l[2])} das mãos (${escreve(l[1])})`).join("\n")}\nAll-in ou fold?\nO que você faz?`;
      const conta = `Todos largam ${pc(res)} das vezes. Quando alguém paga, você ganha ${pc(lin.reduce((s, l) => s + l[2] * l[3], 0) / lin.reduce((s, l) => s + l[2], 0))} das vezes.`;
      ops = nota([["Foldar", 0, `${conta} ${ev > 0 ? "Largar aqui deixa prêmio na mesa." : `O risco de sair custa mais do que os blinds valem: o all-in muda a sua parte em ${pctp(ev)} do total de prêmios.`}`], [`All-in de ${f(S[hero])} bb`, ev, `${conta} Na média, o all-in muda a sua parte em ${pctp(ev)} do total de prêmios.`]], 1.2); d = "";
    }
    usa[ch] = 1; return { tipo: jeito === "pagar" ? "icmpaga" : "icmvai", rival: V, nivel: alvo, rua: "Pré-flop", mesa: `${F.nome} · ${onde === "bolha" ? "Bolha" : "Mesa final"} · ${n} jogadores`, jogadores: n, stacks: S, blinds: [.5, 1], ante: a, hero, cartas: h.map(fc), acoes: ac, board: [], pergunta: q, detalhe: d, opcoes: ops };
  }
  throw new Error("prêmio sem números");
}

/* ---------- KO: eliminar vale dinheiro, mas só se você tiver mais fichas que ele ---------- */
function ko(F, alvo, usa, soConta) {
  for (let z = 0; z < 6000; z++) {
    const n = um([6, 8, 9]), L = mesaDe(n), i = ri(0, n - 2), j = ri(i + 1, n - 1), V = L[i], hero = L[j], a = .1; if (hero === "BB" && rf() < .6) continue;
    const sV = um([6, 8, 9, 10, 12, 14, 16, 18, 20]), cobre = soConta || rf() < .72, sH = cobre ? sV + um([3, 8, 15, 25]) : Math.max(5, sV - um([2, 3, 4, 6])); if (sH === sV || !cobre && sV < 9) continue;
    const E = Math.min(sV, sH) - a, B = meio(sV * um([.25, .33, .5, .7])), p0 = posto(hero), morto = n * a + L.reduce((s, p) => s + (p === V || p === hero ? 0 : posto(p)), 0), pot = r2(morto + E + p0), C = r2(E - p0), b = cobre ? B : 0, prec = C / (pot + C + b), sem = C / (pot + C);
    const h = soConta ? maoBoa(50) : tira(2).sort((x, y) => y - x), mao = nomeMao(h), ch = mao + V; if (usa[ch] || ORDEM.indexOf(mao) > 90 || ORDEM.indexOf(mao) < 3) continue; const larg = atira(V, sV), R = topo(larg);
    const ac = L.slice(0, j).map((p) => p === V ? { p, a: "allin" } : { p, a: "fold" }); ac.push({ p: hero, a: "pensa" });
    const stacks = { "*": Math.max(sV, sH), [V]: sV, [hero]: sH }, R0 = { rival: V, nivel: alvo, rua: "Pré-flop", mesa: `${F.nome} · Mesa de ${n} · all-in de ${f(sV)} bb`, jogadores: n, stacks, blinds: [.5, 1], ante: a, hero, cartas: h.map(fc), acoes: ac, board: [] };
    const hist = `O ${V} vai all-in com ${f(sV)} bb. Você está no ${hero}, com ${f(sH)} bb.\nO prêmio pela cabeça dele vale ${f(B)} bb em fichas.\n${cobre ? "Pote" : "Pote que você disputa:"}${cobre ? " de" : ""} ${f(pot)} bb. Para pagar, você põe ${f(C)} bb.`;
    if (soConta) { const q = Math.round(100 * prec), o = opcoesConta(q, mistura([[Math.round(100 * sem), "Essa é a conta sem o KO. O prêmio dele entra no pote."], [Math.round(100 * C / (pot + b)), "Faltou somar o seu próprio call no pote final."], [q - 10, "É pouco: assim você paga mãos que perdem dinheiro."], [q + 14, "É mais do que precisa."]]), `Some o KO ao pote final: ${f(C)} ÷ (${f(pot)} + ${f(C)} + ${f(b)}) = ${q}%. Sem o KO, seriam ${pc(sem)}.`, (v) => v + "%"); if (!o) continue; usa[ch] = 1; return { ...R0, tipo: "koconta", pergunta: `${hist}\nQuantos % das vezes você precisa ganhar, já contando o KO?`, detalhe: "", opcoes: o }; }
    const g = equi(h, R, 500), ev0 = g * (pot + b) - (1 - g) * C; if (Math.abs(ev0) > 6) continue; const e = equi(h, R), ev = e * (pot + b) - (1 - e) * C, evS = e * pot - (1 - e) * C, muda = cobre ? ev > 0 && evS < 0 : evS < 0 && e * (pot + B) - (1 - e) * C > 0;
    if (alvo === "Médio" ? Math.abs(ev) < 1 || Math.abs(ev) > 5 : Math.abs(ev) < .3 || Math.abs(ev) > 1) continue; if (!muda && rf() < .5 && z < 3000) continue;
    const lado = ev > 0 ? "s" : "n"; if ((usa[lado] || 0) > (usa[lado === "s" ? "n" : "s"] || 0) + 1 && z < 3500) continue; usa[lado] = (usa[lado] || 0) + 1; usa[ch] = 1;
    const conta = cobre ? `Com o KO, você precisa ganhar ${pc(prec)} das vezes (sem ele, seriam ${pc(sem)}). Você ganha ${pc(e)}.` : `Ele tem mais fichas, então você não leva o KO nesta mão. Precisa ganhar ${pc(sem)} das vezes e ganha ${pc(e)}.`;
    return { ...R0, tipo: cobre ? "kopaga" : "koarmadilha", pergunta: `${hist}\nEle vai all-in com ${pc(larg)} das mãos: ${escreve(R)}.${j < n - 1 ? "\nA conta considera que quem fala depois de você larga." : ""}\nO que você faz?`, detalhe: "", opcoes: nota([["Foldar", 0, `${conta} ${ev > 0 ? `Pagar daria ${sg(ev)} bb.` : "Largar é melhor."}`], ["Pagar o all-in", ev, `${conta} Resultado médio: ${sg(ev)} bb.`]], 2) };
  }
  throw new Error("KO sem números");
}

/* ---------- Temas, para o resumo do fim ---------- */
export const TEMA = { preco: "Preço do call", furo: "Conta do blefe", outs: "Contar cartas que ajudam", chance: "Chance do projeto", combos: "Contar as mãos dele", nuts: "Ler a mesa", icmpaga: "Pagar all-in valendo prêmio", icmvai: "All-in valendo prêmio", kopaga: "Pagar all-in no KO", koarmadilha: "KO com menos fichas", koconta: "Conta do KO", blefe: "Blefe no river", valor: "Aposta por valor", catch: "Pagar ou largar no river", projeto: "Projeto contra aposta", semi: "Apostar com projeto", multi: "Pote com 3 jogadores", projeto3: "Mão inteira com projeto", valor3: "Mão inteira com mão forte", push: "All-in ou fold", reshove: "All-in por cima", regra: "Regra do Omaha", omdraw: "Projeto no Omaha", omriver: "River no Omaha" };
export const DICA = { ...COM, preco: "Call ÷ pote final. Meio pote pede 25%. Pote inteiro pede 33%.", furo: "Aposta ÷ (pote + aposta). Meio pote precisa dar certo 33% das vezes. Pote inteiro, 50%.", outs: "Flush: 9 cartas. Sequência nas duas pontas: 8. Sequência no meio: 4.", chance: "Com uma carta por vir, multiplique por 2. Com duas, multiplique por 4.", combos: "Par: até 6 jeitos. Duas cartas diferentes: até 16. Cada carta que você vê tira jeitos dele.", nuts: "Antes de pôr fichas, pergunte: qual é a melhor mão possível nesta mesa?", icmpaga: "Perto do prêmio, perder fichas dói mais do que ganhar ajuda. Pague com menos mãos.", icmvai: "Quem vai all-in pode ganhar sem mostrar. Quem paga, não. Ataque quem tem medo de sair.", kopaga: "Some o KO ao pote antes de fazer a conta. Ele deixa você pagar com mais mãos.", koarmadilha: "Com menos fichas que ele, você não leva o KO. Faça a conta normal.", koconta: "Call ÷ (pote + call + KO)." };
const TT = { preco: "quanto o call precisa?", furo: "quanto o blefe precisa?", outs: "quantas cartas ajudam?", chance: "qual é a chance?", combos: "quantos jeitos?", nuts: "qual é a melhor mão aqui?", icmpaga: "pagar valendo prêmio?", icmvai: "all-in valendo prêmio?", kopaga: "o KO paga a conta?", koarmadilha: "vale pagar?", koconta: "quanto precisa com o KO?", ...TIT };

/* ---------- Roteiro de cada jogo, na ordem em que a sessão acontece ---------- */
const T = (nome, n, S, x = {}) => ({ nome, n, S, cash: false, pre: null, ...x });
const PRE = (nome, n, pre, x = {}) => ({ nome, n, pre, S: pre, cash: false, ...x });
const BW = (nome, S, pre) => ({ nome, faixa: FBW, n: [6, 8, 9], S, pre: pre || null, cash: false, op: 3, par: ["SB", "BB"], semTri: true, semMulti: true });
const A = (F, q, t) => [q, "aq", F, t || ["preco", "furo", "outs", "chance", "combos", "nuts"]];
const om = (k) => (nome, S) => ({ nome: `Omaha ${k} cartas`, om: k, n: [6], S });
const OM = (S, txt) => (k) => { const F = om(k)(txt, S); return [["Aquecimento", "Contas rápidas para ligar a cabeça.", [A(F, 8, ["regra", "preco", "nuts", "furo"])]], ["Qual é a sua mão?", "São sempre 2 cartas da mão e 3 da mesa.", [A(F, 8, ["regra", "nuts"])]], ["Turn: o projeto paga?", "Muita carta parece boa. Nem toda ajuda.", [[18, "om", F, "omdraw"]]], ["River: pagar, largar ou aumentar?", "No Omaha, todo mundo tem mão.", [[16, "om", F, "omriver"]]]]; };
export const JOGOS = {
  texas: { nome: "Texas Hold'em", e: "🂡", f: {
    torneio: ["🏆", "Torneio", "Do começo à mesa final", (F = T("Torneio", [9, 9, 8], [70, 80, 100]), M = T("Torneio", [9, 8], [30, 40, 50]), C = PRE("Torneio", [9, 8], [8, 10, 12, 14, 16, 18])) => [["Aquecimento", "Contas rápidas para ligar a cabeça.", [A(F, 6)]], ["Começo do torneio", "Pilhas grandes. Jogue a mão toda, sem pressa.", [[9, "pos", F], [6, "mao", F]]], ["Meio do torneio", "30 a 50 bb. Cada aposta já pesa.", [[9, "pos", M]]], ["Pilha curta", "All-in ou fold: aqui a conta é rápida.", [[8, "curto", C]]], ["Mesa final", "Agora as fichas valem prêmio.", [[12, "premio", T("Torneio"), "final"]]]]],
    turbo: ["⚡", "Turbo", "Blinds sobem rápido: pilha curta o tempo todo", (F = T("Turbo", [9, 8], [25, 30, 40], { op: 2 }), C = PRE("Turbo", [9, 8, 6], [5, 7, 8, 10, 12, 14, 16, 18, 20])) => [["Aquecimento", "Contas rápidas para ligar a cabeça.", [A(F, 5)]], ["Enquanto ainda tem fichas", "25 a 40 bb. Poucas apostas e o pote já fica grande.", [[11, "pos", F]]], ["All-in ou fold", "De 5 a 20 bb. É aqui que o turbo se decide.", [[18, "curto", C]]], ["Small blind contra big blind", "Todo mundo largou. Sobraram vocês dois.", [[6, "curto", BW("Turbo, blind contra blind", [8, 10], [5, 8, 10, 12, 15, 18])]]], ["Mesa final", "Agora as fichas valem prêmio.", [[10, "premio", T("Turbo"), "final"]]]]],
    deep: ["🌊", "Deep stack", "100 a 200 bb: potes grandes até o river", (F = T("Deep stack", [9, 9, 8], [100, 120, 150, 200])) => [["Aquecimento", "Contas rápidas para ligar a cabeça.", [A(F, 6)]], ["Uma decisão por vez", "Pilha funda: o erro no river custa caro.", [[20, "pos", F]]], ["Mão inteira", "Flop, turn e river da mesma mão.", [[12, "mao", F]]], ["Small blind contra big blind", "Mãos abertas e muita pilha para trás.", [[6, "pos", BW("Blind war", [100, 120, 150])]]], ["Últimas antes de sentar", "Misturado, como na mesa.", [[6, "pos", F]]]]],
    ko: ["🎯", "KO (bounty)", "Eliminar vale dinheiro. Saiba quanto", (F = T("KO", [9, 8], [50, 60, 80]), M = T("KO", [9, 8], [25, 30, 40]), C = PRE("KO", [9, 8, 6], [7, 8, 10, 12, 14, 16])) => [["Aquecimento", "Contas rápidas para ligar a cabeça.", [A(F, 5)]], ["A conta do KO", "Quanto a cabeça dele vale no pote.", [[7, "koconta", T("KO")]]], ["Começo do torneio", "Pilhas grandes.", [[9, "pos", F]]], ["Pagar por causa do KO?", "Cuidado: com menos fichas que ele, você não leva o prêmio.", [[16, "ko", T("KO")]]], ["Meio do torneio", "25 a 40 bb.", [[7, "pos", M]]], ["All-in ou fold", "Pilha curta, conta rápida.", [[6, "curto", C]]]]],
    sng: ["🪑", "Sit & Go", "Uma mesa só: blinds, bolha e 1 contra 1", (F = T("Sit & Go", [9], [40, 50, 60]), M = PRE("Sit & Go", [6, 8], [8, 10, 12, 14, 16]), H = { nome: "HU Sit & Go", n: [2], S: [20, 25, 30], pre: [6, 8, 10, 12, 15], cash: false, op: 2, faixa: HU, par: ["SB", "BB"], semTri: true, semMulti: true }) => [["Aquecimento", "Contas rápidas para ligar a cabeça.", [A(F, 5)]], ["Mesa cheia", "Começo do Sit & Go, com 9 jogadores.", [[12, "pos", F]]], ["Blinds altos", "All-in ou fold.", [[9, "curto", M]]], ["Bolha", "4 jogadores, 3 prêmios. Aqui se ganha o Sit & Go.", [[16, "premio", T("Sit & Go"), "bolha"]]], ["1 contra 1", "Sobraram dois. Quase toda mão joga.", [[4, "curto", H], [4, "pos", H]]]]],
    spin: ["🌀", "Spin & Go", "3 jogadores, até 25 bb", (F = { nome: "Spin & Go", n: [3], S: [25, 25, 22, 20], cash: false, op: 2, pre: [8, 10, 12, 14, 16], faixa: SP }, H = { nome: "HU Spin", n: [2], S: [20, 25], pre: [6, 8, 10, 12, 15], cash: false, op: 2, faixa: HU, par: ["SB", "BB"], semTri: true, semMulti: true }) => [["Aquecimento", "Contas rápidas para ligar a cabeça.", [A(F, 5)]], ["Três na mesa", "Ranges abertos desde a primeira mão.", [[18, "pos", F]]], ["Blinds altos", "All-in ou fold, com três.", [[12, "curto", F]]], ["1 contra 1", "Sobraram dois. Quase toda mão joga.", [[8, "curto", H], [7, "pos", H]]]]],
    cash: ["💵", "Cash game", "Mesa de 6 e de 9, 100 a 200 bb", (F = T("Cash", [6, 6, 9], [100, 100, 150, 200], { cash: true })) => [["Aquecimento", "Contas rápidas para ligar a cabeça.", [A(F, 6)]], ["Uma decisão por vez", "Valor, blefe, call e projeto, misturados.", [[20, "pos", F]]], ["Mão inteira", "Flop, turn e river da mesma mão.", [[12, "mao", F]]], ["Small blind contra big blind", "Mãos abertas dos dois lados.", [[6, "pos", { ...BW("Blind war", [100, 150]), cash: true }]]], ["Últimas antes de sentar", "Misturado, como na mesa.", [[6, "pos", F]]]]],
    hu: ["🥊", "1 contra 1", "Heads-up, de 6 a 100 bb", (G = { n: [2], faixa: HU, cash: false, op: 2, par: ["SB", "BB"], semTri: true, semMulti: true }, F = { ...G, nome: "HU", S: [40, 60, 80, 100] }, M = { ...G, nome: "HU", S: [20, 25, 30] }, C = { ...G, nome: "HU", S: [10], pre: [6, 8, 10, 12, 15] }) => [["Aquecimento", "Contas rápidas para ligar a cabeça.", [A(F, 5)]], ["Pilha grande", "40 a 100 bb.", [[15, "pos", F], [6, "mao", F]]], ["Pilha média", "20 a 30 bb.", [[12, "pos", M]]], ["All-in ou fold", "De 6 a 15 bb.", [[12, "curto", C]]]]],
  } },
  omaha: { nome: "Omaha", e: "🃏", f: {
    cash: ["💵", "Cash game", "Mesa de 6, 100 bb", OM([100])], deep: ["🌊", "Deep stack", "Mesa de 6, 150 a 200 bb", OM([150, 200])], torneio: ["🏆", "Torneio", "Mesa de 6, 50 a 60 bb", OM([50, 60])],
  } },
};
delete JOGOS.omaha; // escondido desde 22/12/2026: as mãos de Omaha ainda não foram conferidas
/* Divide as perguntas entre as partes, guardando a proporção. Mão inteira conta 3 perguntas */
export function roteiro(jogo, formato, N, om) {
  const B = JOGOS[jogo].f[formato][3](...(jogo === "omaha" ? [om || 4] : [])), L = B.flatMap(([nome, dica, I]) => I.map((x) => ({ nome, dica, q: x[0] * N / 50, k: x[1], F: x[2], o: x[3] })));
  for (const x of L) x.c = x.k === "mao" ? 3 * Math.round(x.q / 3) : Math.floor(x.q); let falta = N - L.reduce((s, x) => s + x.c, 0);
  const S = L.filter((x) => x.k !== "mao").sort((a, b) => (b.q - b.c) - (a.q - a.c)); for (let i = 0; falta > 0; i++, falta--) S[i % S.length].c++; for (let i = 0; falta < 0; i++) if (S[i % S.length].c > 1) { S[i % S.length].c--; falta++; }
  return L.filter((x) => x.c);
}
/* Entrega as mãos aos poucos, na ordem da sessão */
export async function* gera(jogo, formato, N, omc) {
  const vistos = new Set(); const pronta = (m, x) => { const { tipo, rival, ...d } = m, ch = m.cartas.join("") + m.hero; if (vistos.has(ch)) return null; vistos.add(ch);
    const r = { ...d, tipo, id: "mod-" + [...crypto.getRandomValues(new Uint8Array(8))].map((y) => y.toString(16).padStart(2, "0")).join(""), bloco: x.nome, dica: x.dica, titulo: `${m.cartas.join(" ")} no ${m.hero}: ${TT[tipo] || "o que você faz?"}` };
    if (m.perguntas) r.perguntas = m.perguntas.map((q) => ({ ...q, pergunta: junta(q), detalhe: undefined, comentario: DICA[tipo] })); else { r.pergunta = junta(m); r.comentario = DICA[tipo]; delete r.detalhe; } return cinco(r); };
  let alt = ri(0, 1); const usaP = {};
  for (const x of roteiro(jogo, formato, N, omc)) {
    let tem = 0, erros = 0, usa = {}; let fila = []; const filaQ = [];
    while (tem < x.c) {
      const nivel = alt++ % 2 ? "Difícil" : "Médio"; let m;
      try {
        if (x.k === "aq") { if (!fila.length) fila = mistura(x.o); m = AQ[fila.pop()](x.F); }
        else if (x.k === "pos") { if (!filaQ.length) { const q = Math.min(3, x.c - tem), F = x.F; filaQ.push(...geraProva(Math.ceil(q / 2), Math.floor(q / 2), 0, F)); } m = filaQ.pop(); }
        else if (x.k === "mao") m = geraProva(0, 0, 1, x.F)[0];
        else if (x.k === "curto") m = curto({ ...x.F, max: 900 }, nivel, usa);
        else if (x.k === "premio") m = premio(x.F, nivel, usa, x.o, alt % 4 < 2 ? "pagar" : "ir");
        else if (x.k === "ko" || x.k === "koconta") m = ko(x.F, nivel, usa, x.k === "koconta");
        else if (x.k === "om") m = omaha({ ...x.F, quero: x.o === "omdraw" ? "draw" : "river" }, nivel, usaP);
      } catch (e) { usa = {}; if (++erros > 25) { x.k = "aq"; x.o = x.F.om ? ["preco", "furo", "nuts"] : ["preco", "furo", "outs", "chance", "combos"]; } continue; }
      const r = m && pronta(m, x); if (!r) { if (++erros > 60) throw new Error("sem perguntas: " + x.k); continue; }
      tem += r.perguntas ? r.perguntas.length : 1; yield r;
    }
  }
}
