// Mão completa: uma pergunta por decisão, do pré-flop até a mão acabar. Primeiro a ação; se a ação é apostar, depois o tamanho (20% a 80% do pote).
// As respostas são só a ação. O motivo e a conta aparecem depois que a pessoa responde.
import { forca, cat, projeto, grupo, monta, faixa, TRES, PAGA3, P9, POSG, tamanho, vezes3 } from "../supabase/functions/tm-prova-mod/gera.js";
const RK = "23456789TJQKA", NP = "♠♥♦♣", fc = (c) => RK[c >> 2].replace("T", "10") + NP[c & 3], rf = Math.random, ri = (a, b) => a + Math.floor(rf() * (b - a + 1)), um = (a) => a[ri(0, a.length - 1)];
const r1 = (x) => Math.round(x * 10) / 10, f = (x) => String(r1(x)).replace(".", ","), pc = (x) => Math.round(100 * x) + "%", sg = (x) => (r1(x) > 0 ? "+" : "") + f(r1(x) || 0);
const NM = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "valetes", "damas", "reis", "ases"], TAM = [.2, .3, .4, .5, .6, .7, .8], GS = ["nada", "proj", "fraco", "alto", "forte"];
const ROT = { nada: "nada", proj: "projeto", fraco: "par fraco", alto: "par alto", forte: "dois pares ou melhor" };
const nomeMao = (h) => { const [a, b] = h; return RK[a >> 2] + RK[b >> 2] + (a >> 2 === b >> 2 ? "" : (a & 3) === (b & 3) ? "s" : "o"); };
const fala = (h, b) => { const v = forca([...h, ...b]), k = cat(v), R = v - k * 2 ** 20, p = b.length < 5 ? projeto(h, b) : 0, pj = p === 17 ? "projeto de flush e de sequência" : p === 9 ? "projeto de flush" : p === 8 ? "projeto de sequência" : "";
  const n = k === 0 ? "" : k === 1 ? `par de ${NM[Math.floor(R / 4096)]}` : k === 2 ? `dois pares, de ${NM[Math.floor(R / 256)]} e de ${NM[Math.floor(R / 16) % 16]}` : k === 3 ? `trinca de ${NM[Math.floor(R / 256)]}` : k === 4 ? "sequência" : k === 5 ? "flush" : k === 6 ? "full house" : "quadra ou melhor";
  return n ? n + (pj && k < 4 ? ` e ${pj}` : "") : pj || "só carta alta"; };
const lista = (a) => a.length > 1 ? a.slice(0, -1).join(", ") + " e " + a.at(-1) : a[0];
/* chance de cada mão dele perder para a sua no fim da mão, com as cartas que faltam sorteadas (as mesmas para todas) */
function vence(h, b, vil, N = 260) {
  const falta = 5 - b.length, sort = []; if (!falta) sort.push([]); else while (sort.length < N) { const x = []; while (x.length < falta) { const c = ri(0, 51); if (!h.includes(c) && !b.includes(c) && !x.includes(c)) x.push(c); } sort.push(x); }
  const eu = sort.map((x) => forca([...h, ...b, ...x]));
  for (const v of vil) { let w = 0, t = 0; sort.forEach((x, i) => { if (x.includes(v.c[0]) || x.includes(v.c[1])) return; const z = forca([v.c[0], v.c[1], ...b, ...x]); w += eu[i] > z ? 1 : eu[i] === z ? .5 : 0; t++; }); v.w = t ? w / t : .5; v.g = grupo(v.c, b); }
}
const junta = (vil, peso) => { let n = 0, w = 0; for (const v of vil) { const p = v.p * peso(v); n += p; w += p * v.w; } return { n, w: n ? w / n : 0 }; };
const pontos = (ops, P, k) => { const m = Math.max(...ops.map((o) => o[1])); return ops.map(([t, ev, ex]) => [t, ev === m ? 10 : Math.max(0, Math.min(8, Math.round(8 - k * (m - ev) / P))), (ev === m ? "Certo. " : "") + ex]); };
/* Só entram decisões de pré-flop em que as nossas faixas e a tabela do Pocket33 (torneio, 40 a 100 bb) dão a mesma resposta. Mão em disputa fica de fora. */
const L_ = (t) => t.split(" ");
const LARGA_ABRE = { UTG: L_("A8o A7o A6o A5o K9o QTo JTo Q9o J9o T9o Q8s J9s T8s 97s 86s 75s"), HJ: L_("Q9o J9o T9o K8o A3o A2o 97s J7s 86s 75s T7s"), CO: L_("J9o K7o Q8o T8o J6s 75s 64s K6o J8o") }; for (const p of ["UTG+1", "MP", "LJ"]) LARGA_ABRE[p] = L_("A5o A4o K9o Q9o J9o T9o T8s 97s 86s 75s J8s Q7s");
const LARGA_SB = L_("Q9o J9o T9o K8o Q8o 98o J7s T6s 75s 64s K7o"), LARGA_CEDO = L_("A9o A8o A7o A6o A5o KTo K9o QTo Q9o JTo J9o T9o K8o"), CEDO_ = ["UTG", "UTG+1", "MP"], TARDE_ = ["CO", "BTN"];
const DISPUTA = { BB: L_("ATo A9o A8o A7o AJo 88 99 ATs"), BTN: L_("A9s A8s A7s KQs KQo AJo ATo 88 99 ATs") };
/* o que fazer contra um aumento: "tri" (aumentar de novo), "simples" (pagar), "larga" ou null (em disputa: não perguntar) */
function contra(mao, B, A, op, cash) {
  if (B === "BB" && ((op >= 3 && ["98o", "T9o"].includes(mao)) || (cash && !["CO", "BTN", "SB"].includes(A) && L_("QJo JTo KJo KTo ATo").includes(mao)))) return null; // aumento maior ou sem ante: pagar com estas fica em disputa
  const forte = L_("QQ KK AA AKs AKo"), tarde = TARDE_.includes(A);
  if (forte.includes(mao) || (tarde && L_("JJ TT AQs AQo AJs").includes(mao))) return "tri";
  if (B === "SB") return tarde && LARGA_SB.includes(mao) ? "larga" : null;
  if (CEDO_.includes(A) && ["HJ", "CO", "BTN"].includes(B) && LARGA_CEDO.includes(mao)) return "larga";
  if (B === "BB" || B === "BTN") return faixa(B, "pagou", A).includes(mao) && !TRES.includes(mao) && !((tarde || A === "SB") && DISPUTA[B].includes(mao)) ? "simples" : null;
  return null;
}
export function completa(F, quero = "joga") {
  const n = um(F.n), S = um(F.S), ante = F.cash ? 0 : .1, L = P9.slice(9 - n);
  const D = new Set(); while (D.size < 7) D.add(ri(0, 51)); const c = [...D], h = c.slice(0, 2).sort((a, b) => b - a), b5 = c.slice(2), mao = nomeMao(h);
  if (new Set(b5.map((x) => x >> 2)).size < 5 || [0, 1, 2, 3].some((s) => b5.filter((x) => (x & 3) === s).length > 3)) return null;
  const vbs = (V) => V.map((v) => String.fromCharCode(48 + v[0], 48 + v[1])).join(""), Q = [], ac = [], gaps = [], pensa = (t, ops, rua, com, x = {}) => { ac.push({ p: hero, a: "pensa", q: Q.length }); Q.push({ rua, pergunta: t, opcoes: ops, comentario: com, ...x }); };
  const i = ri(0, L.length - 2), j = ri(i + 1, L.length - 1), A = L[i], B = L[j], op = F.op || tamanho(A, S, F.cash, n), heroAbre = rf() < .5, hero = heroAbre ? A : B, V = heroAbre ? B : A;
  const pot0 = r1(1.5 + n * ante), base = { jogadores: n, stacks: { "*": S }, blinds: [.5, 1], ante, hero, cartas: h.map(fc), acoes: ac, board: [], mesa: `${F.nome} · Mesa de ${n} · ${S} bb` };
  const fim = (txt, extra) => ({ ...base, ...extra, rival: V, perguntas: Q, gap: Math.min(...gaps, 9), fim: txt });
  /* ---- Pré-flop ---- */
  const abre = faixa(hero, "abriu", B).includes(mao), ate = "A mão segue no flop. Aqui o treino é só antes dele."; let modo;
  const PC = "Antes do flop, a posição manda: quanto mais gente fala depois de você, melhor precisa ser a mão.";
  if (heroAbre) {
    if (B === "SB") return null; L.slice(0, i).forEach((p) => ac.push({ p, a: "fold" })); const larga = !abre && (LARGA_ABRE[hero] || []).includes(mao);
    if (quero === "larga" ? !larga : quero === "pre" ? !(larga || abre) : !abre) return null;
    pensa(`${i ? "Todos largam até você, no" : "Você é o primeiro a falar, no"} ${hero}.\nPote de ${f(pot0)} bb.\nO que você faz?`, [["Foldar", abre ? 0 : 10, abre ? `${mao} é boa o bastante para abrir no ${hero}.` : `Certo. ${mao} fica fora das mãos que abrem no ${hero}: ainda falam ${L.length - i - 1} jogadores depois de você.`], ["Só pagar 1 bb", hero === "SB" ? (abre ? 6 : 3) : 2, hero === "SB" ? "Completar no small blind existe, principalmente em torneio com ante. Aqui o plano mais simples é aumentar ou largar." : "Só completar deixa os outros entrarem barato. Se a mão serve para jogar, aumente. Se não serve, largue."], ["Aumentar", abre ? 10 : 0, abre ? `Certo. ${mao} entra nas mãos que abrem no ${hero}. Aumentando, você também pode levar os blinds na hora. Agora falta escolher o tamanho.` : `${mao} é fraca para abrir no ${hero}. Quem pagar costuma ter mão melhor.`]], "Pré-flop", PC, { eu: { t: `O que o ${hero} abre`, abre: faixa(hero, "abriu", B) } });
    if (!abre) { ac.push({ p: hero, a: "fold" }); return fim("Você largou, e a mão acabou aqui para você."); }
    const [TT, PT] = { 2.2: [[2.2, 3, 4, 5, 6], [10, 7, 3, 1, 0]], 2.5: [[2, 2.5, 3, 4, 5], [6, 10, 8, 4, 1]], 3: [[2, 2.5, 3, 4, 5], hero === "SB" ? [3, 7, 10, 7, 3] : [3, 8, 10, 7, 3]], 3.5: [[2, 2.5, 3.5, 4.5, 6], [2, 5, 10, 7, 1]], 4: [[2, 3, 4, 5, 7], [1, 6, 10, 6, 1]] }[op];
    pensa(`Você decide aumentar no ${hero}.\nTodos têm ${S} bb.\nPara quanto você aumenta?`, TT.map((t, x) => [`${f(t)} bb`, PT[x], t === op ? `Certo. ${hero === "SB" ? `No small blind você joga a mão inteira falando antes do big blind. Aumentando para ${f(op)} bb, ele paga caro para entrar com posição.` : S >= 130 ? "Com pilha funda, o aumento cresce um pouco: o pote precisa acompanhar as fichas que ainda faltam entrar." : S < 80 ? "Com esta pilha, um aumento pequeno já basta, e você perde menos quando alguém aumenta de novo." : "É o bastante para fazer muita mão largar, sem arriscar demais quando alguém aumenta de novo."}` : t < op ? "Fica barato: quem fala depois paga com quase tudo." : "Arrisca mais do que precisa: as mãos piores largam e só as melhores continuam."]), "Pré-flop", `Olhe a pilha e a posição antes de escolher o tamanho. Referência nossa: com ${S} bb no ${hero}, cerca de ${f(op)} bb. Uma diferença de meio blind não é erro.`, { eu: { t: `O que o ${hero} abre`, abre: faixa(hero, "abriu", B) } });
    ac.push({ p: A, a: "raise", to: op }); modo = "simples"; if (quero === "pre") return fim(ate);
  } else {
    if (hero !== "BB" && hero !== "SB" && A === "SB") return null; L.slice(0, i).forEach((p) => ac.push({ p, a: "fold" })); ac.push({ p: A, a: "raise", to: op }); L.slice(i + 1, j).forEach((p) => ac.push({ p, a: "fold" }));
    const cedo = CEDO_.includes(A); modo = contra(mao, B, A, op, F.cash); if (!modo || (quero !== "pre" && (quero === "larga") !== (modo === "larga"))) return null;
    const dele = { vb: vbs(monta(faixa(A, "abriu", B), h)), eu: { t: `${B} contra ${A}`, tri: TRES, paga: hero === "SB" ? [] : faixa(B, "pagou", A) } };
    const oop = POSG.indexOf(B) < POSG.indexOf(A), vz = vezes3(!oop, S, A), alvo = r1(op * vz);
    pensa(`O ${A} aumenta para ${f(op)} bb, e você fala no ${B}.\nPote de ${f(pot0 + op)} bb.\nO que você faz?`, [["Foldar", modo === "larga" ? 10 : 0, modo === "larga" ? `Certo. ${mao} parece jogável, mas costuma ficar atrás das mãos que o ${A} abre${cedo ? ", que são fortes" : ""}.` : `${mao} é boa demais para largar contra um aumento do ${A}.`], [`Pagar ${f(op)} bb`, modo === "simples" ? 10 : modo === "tri" ? 5 : 1, modo === "simples" ? `Certo. ${mao} joga bem no flop e custa pouco. Se aumentar de novo, só paga quem tem mão melhor.` : modo === "tri" ? "Dá para jogar assim, mas você deixa o pote pequeno e os outros entrarem com uma mão que pede mais dinheiro." : `Com ${mao}, quando você acerta um par, muitas vezes ele tem o mesmo par com carta maior.`], ["Aumentar de novo (3-bet)", modo === "tri" ? 10 : modo === "simples" ? 3 : 1, modo === "tri" ? `Certo. ${mao} está na frente da maioria das mãos que pagam. Aumente para colocar mais dinheiro.` : `Quem paga ou aumenta de novo costuma ter mão melhor que ${mao}.`]], "Pré-flop", PC, dele);
    if (modo === "larga") { ac.push({ p: hero, a: "fold" }); return fim("Você largou, e a mão acabou aqui para você."); }
    if (modo === "tri") {
      const T = [vz - 2, vz - 1, vz, vz + 1, vz + 2.5].filter((k) => k >= 2).concat(vz === 3 ? [7] : []), pt = (k) => { const d = Math.abs(k - vz); return d === 0 ? 10 : d === 1 ? 6 : d < 2.1 ? 2 : 0; };
      pensa(`Você decide aumentar de novo. O ${A} colocou ${f(op)} bb.\nTodos têm ${S} bb.\nVocê fala ${oop ? "antes" : "depois"} dele no flop.\nPara quanto você aumenta?`, T.map((k) => [`${f(op * k)} bb (${f(k)} vezes o aumento dele)`, pt(k), pt(k) === 10 ? `Certo. ${oop ? `Falando antes dele, cerca de ${f(vz)} vezes: você cobra mais caro porque vai jogar em desvantagem.` : `Falando depois dele, cerca de ${f(vz)} vezes já basta.`}${S >= 130 && A !== "SB" ? " Com pilha funda, o tamanho sobe um pouco." : ""}` : k < vz ? "Fica barato: ele paga com quase tudo." : "Arrisca mais do que precisa: só as mãos melhores continuam."]), "Pré-flop", "Tamanho do 3-bet: cerca de 3 vezes quando você fala depois dele, cerca de 4 vezes quando fala antes. Com 150 bb, meio aumento a mais nos dois casos.", dele);
      ac.push({ p: B, a: "raise", to: alvo }); base.t3 = alvo;
    } else ac.push({ p: B, a: "call" });
    if (quero === "pre") { delete base.t3; return fim(ate, { tipo3: modo }); }
  }
  const t3 = base.t3 || 0; delete base.t3; L.slice(j + 1).forEach((p) => ac.push({ p, a: "fold" })); if (heroAbre) { const x = ac.splice(-(L.length - j - 1) || ac.length); L.slice(i + 1, j).forEach((p) => ac.push({ p, a: "fold" })); ac.push({ p: B, a: "call" }, ...x); } if (t3) ac.push({ p: A, a: "call" });
  const put = t3 || op; let P = r1(n * ante + 2 * put + ([A, B].includes("SB") ? 0 : .5) + ([A, B].includes("BB") ? 0 : 1)), rest = S - ante - put;
  let vil = monta(t3 ? PAGA3 : faixa(V, heroAbre ? "pagou" : "abriu", hero), [...h, ...b5]).sort(() => rf() - .5).map((c) => ({ c, p: 1 }));
  /* ---- Como ele paga: igual do flop ao river ---- */
  const lim = { nada: 0, proj: um([.4, .5, .6, .7]), fraco: um([.2, .3, .4, .5]), alto: um([.5, .6, .7]), forte: 9 }; if (lim.alto <= lim.fraco) lim.alto = r1(lim.fraco + .2);
  const antes = POSG.indexOf(V) < POSG.indexOf(hero), RUAS = ["Flop", "Turn", "River"]; let fez = 0, apostou = 0, passou = false;
  for (let r = 0; r < 3; r++) {
    const b = b5.slice(0, 3 + r), rua = RUAS[r]; ac.push({ rua, cartas: (r ? [b5[2 + r]] : b).map(fc) }); vence(h, b, vil);
    const tem = `Você tem ${fala(h, b)}.`, T = junta(vil, () => 1), comp = (V2, T2) => lista(GS.filter((g) => junta(V2, (v) => v.g === g).n / T2 >= .005).map((g) => `${pc(junta(V2, (v) => v.g === g).n / T2)} ${ROT[g]}`)), mesa = r ? `${rua}: ${fc(b5[2 + r])}. A mesa ficou ${b.map(fc).join(" ")}.` : `Flop ${b.map(fc).join(" ")}.`;
    if (T.n < 12 || (r < 2 && r && GS.some((g) => junta(vil, (v) => v.g === g).n > T.n * .97))) return null;
    /* Ele aposta */
    if ((!heroAbre && !t3 && r === 0 ? .5 : passou || (!heroAbre && !t3) ? .4 : 0) > rf()) {
      const peso = r === 2 ? um([{ fraco: 0, alto: 1, forte: 1, nada: .5 }, { fraco: 0, alto: 1, forte: 1, nada: 1 / 3 }, { fraco: 0, alto: 0, forte: 1, nada: .5 }, { fraco: 0, alto: 1, forte: 1, nada: 1 }]) : um([{ proj: 1, fraco: 1, alto: 1, forte: 1, nada: 0 }, { proj: 1, fraco: 0, alto: 1, forte: 1, nada: 0 }, { proj: 1, fraco: 0, alto: 1, forte: 1, nada: .5 }, { proj: 1, fraco: 1, alto: 1, forte: 1, nada: 1 }]);
      const cont = {}, V2 = vil.filter((v) => { const w = peso[v.g] || 0; if (w === 1) return true; if (!w) return false; cont[v.g] = (cont[v.g] || 0) + 1; return cont[v.g] % Math.round(1 / w) === 0; }), N = junta(V2, () => 1), s = um([.3, .4, .5, .6, .7, .8]), a = r1(P * s), al = r1(3 * a); if (N.n < 6 || al > rest * .8) return null;
      const so = um([["forte"], ["alto", "forte"]]), K = junta(V2, (v) => so.includes(v.g) ? 1 : 0), FE = 1 - K.n / N.n, evc = N.w * (P + a) - (1 - N.w) * a, evr = FE * (P + a) + (1 - FE) * (K.w * (P + al) - (1 - K.w) * al), pr = a / (P + 2 * a);
      const ops = [["Foldar", 0, evc > 0 ? `Pagando, você ganha ${pc(N.w)} das vezes e só precisa de ${pc(pr)}. Largar joga dinheiro fora.` : `Pagando, você ganha só ${pc(N.w)} das vezes e precisa de ${pc(pr)}.`], [`Pagar ${f(a)} bb`, evc, `Você ganha ${pc(N.w)} das vezes e precisa de ${pc(pr)}. Resultado médio: ${sg(evc)} bb.`], [`Aumentar para ${f(al)} bb`, evr, `Ele larga ${pc(FE)} das vezes. Quando continua, você ganha ${pc(K.w)}. Resultado médio: ${sg(evr)} bb.`]];
      const o = ops.map((x) => x[1]).sort((x, y) => y - x); if ((o[0] - o[1]) / P < .08) return null; gaps.push((o[0] - o[1]) / P);
      const tudo = GS.filter((g) => peso[g] === 1).map((g) => ROT[g]), meia = GS.filter((g) => peso[g] && peso[g] < 1).map((g) => `${peso[g] === .5 ? "metade" : "um terço"} das mãos com ${ROT[g]}`);
      if (!antes) ac.push({ p: hero, a: "check" }); ac.push({ p: V, a: "bet", to: a });
      pensa(`${mesa}\n${tem}\nPote de ${f(P)} bb. ${antes ? "" : "Você deu check. "}Ele aposta ${f(a)} bb (${pc(s)} do pote).\nEle aposta assim com ${lista([...tudo.map((x) => x === "nada" ? "todas as mãos sem nada" : x), ...meia])}. Isso dá: ${comp(V2, N.n)}.\nSe você aumentar, ele só continua com ${so.length > 1 ? "par alto ou melhor" : "dois pares ou melhor"}.\nO que você faz?`, pontos(ops, P, 22), rua, "Para pagar, compare duas coisas: quantas vezes você ganha e o preço da aposta. A conta considera que depois ninguém aposta mais.", { vb: vbs(V2.map((v) => v.c)) });
      if (o[0] === 0) { ac.push({ p: hero, a: "fold" }); return Q.length >= 3 + heroAbre ? fim("Você largou, e a mão acabou aqui para você.", { rua }) : null; }
      if (o[0] === evr) { ac.push({ p: hero, a: "raise", to: al }, { p: V, a: "fold" }); return Q.length >= 3 + heroAbre ? fim("Ele largou, e o pote é seu.", { rua }) : null; }
      ac.push({ p: hero, a: "call" }); P = r1(P + 2 * a); rest -= a; vil = V2; fez++; passou = false; if (r === 2) break; continue;
    }
    /* Ninguém apostou ainda: check ou aposta, e depois o tamanho */
    if (!heroAbre && !t3 && !antes && r === 0) { ac.push({ p: hero, a: "check" }, { p: V, a: "check" }); passou = true; continue; }
    if (antes) ac.push({ p: V, a: "check" });
    const evs = TAM.map((s) => { const a = r1(P * s), K = junta(vil, (v) => lim[v.g] >= s - 1e-9 ? 1 : 0), FE = 1 - K.n / T.n; return { s, a, K, FE, ev: FE * P + (1 - FE) * (K.w * (P + a) - (1 - K.w) * a) }; }), chk = T.w * P, or = [...evs].sort((x, y) => y.ev - x.ev), m = or[0]; if (evs.at(-1).a > rest * .7) return null;
    const dif = (m.ev - chk) / P; if (Math.abs(dif) < .06) return null; gaps.push(Math.abs(dif));
    const paga = r === 2 ? `par fraco até ${pc(lim.fraco)} do pote, par alto até ${pc(lim.alto)}, dois pares ou melhor paga tudo. Sem nada, larga` : `projeto até ${pc(lim.proj)} do pote, par fraco até ${pc(lim.fraco)}, par alto até ${pc(lim.alto)}, dois pares ou melhor paga tudo. Sem nada, larga`;
    const cena = `${mesa}\n${tem}\nPote de ${f(P)} bb. ${antes ? "Ele deu check." : "Você fala primeiro."}\nEle tem: ${comp(vil, T.n)}.\nEle paga assim: ${paga}. Ele não aumenta.${r ? "" : "\nPar alto é o par com a maior carta da mesa, ou acima dela."}`, conta = (e) => `Ele larga ${pc(e.FE)} das vezes.${e.FE < .995 ? ` Quando paga, você ganha ${pc(e.K.w)}.` : ""} Resultado médio: ${sg(e.ev)} bb.`;
    const nota1 = r === 2 ? "Aposte por dois motivos: ser pago por mão pior ou fazer mão melhor largar." : "Aposte por dois motivos: ser pago por mão pior ou fazer mão melhor largar. A conta considera que depois ninguém aposta mais.";
    pensa(`${cena}\nO que você faz?`, [["Dar check", dif < 0 ? 10 : dif < .12 ? 4 : 0, dif < 0 ? `Certo. Sem apostar, você fica em média com ${f(chk)} bb deste pote. A melhor aposta daria ${f(m.ev)} bb.` : `Sem apostar, você fica em média com ${f(chk)} bb deste pote. Apostando bem, chega a ${f(m.ev)} bb.`], ["Apostar", dif > 0 ? 10 : dif > -.12 ? 4 : 0, dif > 0 ? "Certo. Agora falta escolher o tamanho." : `Mesmo a melhor aposta (${pc(m.s)} do pote) rende menos que o check: ${conta(m)}`]], rua, nota1, { vb: vbs(vil.map((v) => v.c)) });
    if (dif < 0) { ac.push({ p: hero, a: "check" }); if (!antes) ac.push({ p: V, a: "check" }); passou = true; if (r === 2) break; continue; }
    if ((m.ev - or[1].ev) / P < .008) return null;
    pensa(`Você decide apostar. Pote de ${f(P)} bb.\nEle paga assim: ${paga}.\nQual é o tamanho da aposta?`, pontos(evs.map((e) => [`${pc(e.s)} do pote (${f(e.a)} bb)`, e.ev, conta(e)]), P, 30), rua, "Olhe até onde cada mão dele paga. Com mão boa, aposte o máximo que a mão pior ainda paga. No blefe, aposte o mínimo que faz ele largar.", { vb: vbs(vil.map((v) => v.c)) });
    base.tams = [...(base.tams || []), m.s]; ac.push({ p: hero, a: "bet", to: m.a }); apostou++; fez++;
    if (r === 2) { if (rf() < m.FE) { ac.push({ p: V, a: "fold" }); return fim("Ele largou, e o pote é seu.", { rua: "Mão completa" }); } }
    vil = vil.filter((v) => lim[v.g] >= m.s - 1e-9); if (vil.length < 6) return null; ac.push({ p: V, a: "call" }); P = r1(P + 2 * m.a); rest -= m.a; passou = false;
  }
  if (!fez || Q.length < 4 + heroAbre) return null;
  let x = rf() * junta(vil, () => 1).n, v = vil[0]; for (const y of vil) { x -= y.p; v = y; if (x <= 0) break; } const eu = forca([...h, ...b5]), ele = forca([v.c[0], v.c[1], ...b5]);
  ac.push({ p: V, a: "mostra", cartas: [v.c[0], v.c[1]].map(fc) }); return fim(eu > ele ? "Você ganhou o pote." : eu === ele ? "Empate: vocês dividem o pote." : "Ele ganhou desta vez. O que vale é a decisão, não o resultado de uma mão só.", { rua: "Mão completa" });
}
