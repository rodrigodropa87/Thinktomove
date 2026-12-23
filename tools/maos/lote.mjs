// Cria mãos novas para o TREINO com o mesmo motor da Avaliação de moderador (posições variadas, conta carta a carta).
// Aqui a pergunta mostra também as mãos do adversário. Uso: node tools/maos/lote.mjs AAAA-MM-DD QUANTAS
// Grava maos/qz-*.json e acrescenta no fim de maos/lista.json, alternando níveis e streets.
import fs from "fs";import path from "path";import { fileURLToPath } from "url";
const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const tmp = path.join(fs.mkdtempSync("/tmp/gera-"), "gera.mjs");fs.copyFileSync(path.join(RAIZ, "supabase/functions/tm-prova-mod/gera.js"), tmp);
const { geraProva } = await import(tmp);
const [DATA, N] = [process.argv[2], +process.argv[3]];if (!/^\d{4}-\d\d-\d\d$/.test(DATA || "") || !(N > 0 && N <= 200)) throw "Uso: node lote.mjs AAAA-MM-DD QUANTAS (1 a 200)";
const TIT = { blefe: "o projeto não veio, e agora?", valor: "quanto apostar por valor?", catch: "pagar ou largar a aposta no river?", projeto: "projeto contra aposta no turn", semi: "vale apostar com projeto?", multi: "apostar contra dois?", projeto3: "três decisões com projeto", valor3: "três decisões com mão forte" };
const COM = { blefe: "No blefe, pergunte primeiro: que mãos ele larga? Se são poucas, dar check é a melhor jogada.", valor: "Aposta de valor só é boa quando mais mãos piores do que melhores pagam.", catch: "Para pagar, compare duas coisas: quantas vezes você ganha e o preço da aposta.", projeto: "Com projeto, some três coisas: a chance de melhorar, o que você ainda ganha depois e as mãos que ele larga.", semi: "Apostar com projeto ganha de dois jeitos: quando ele larga agora e quando a sua carta vem.", multi: "Contra dois, os dois precisam largar. Por isso blefe em pote com mais gente funciona menos." };
COM.projeto3 = COM.semi; COM.valor3 = COM.valor;
const RK = "AKQJT98765432", cls = (c) => { const [a, b] = c.map((x) => x.slice(0, -1).replace("10", "T")), o = RK.indexOf(a) <= RK.indexOf(b) ? a + b : b + a; return (a === b ? a + a : o + (c[0].slice(-1) === c[1].slice(-1) ? "s" : "o")).replace(/T/g, "T"); };
const LP = path.join(RAIZ, "maos/lista.json"), lista = JSON.parse(fs.readFileSync(LP, "utf8")), tit = new Set(lista.map((x) => x.titulo)), B = { "Médio": [], "Difícil": [], "Avançado": [] };
const junta = (q) => q.pergunta.replace("\nO que você faz?", "\n" + q.detalhe + "\nO que você faz?");
const meta = { "Médio": Math.ceil(N * .4), "Difícil": Math.ceil(N * .4) }; meta["Avançado"] = N - meta["Médio"] - meta["Difícil"];
for (let z = 0; z < 60 && Object.keys(B).some((k) => B[k].length < meta[k]); z++) for (const h of geraProva()) {
  if (B[h.nivel].length >= meta[h.nivel]) continue;
  const titulo = `${cls(h.cartas)} no ${h.hero} contra ${h.rival}: ${TIT[h.tipo]}`; if (tit.has(titulo)) continue; tit.add(titulo);
  const { tipo, rival, detalhe, ...d } = h, com = COM[tipo];
  const m = { ...d, id: "qz-" + h.id.slice(4), titulo, data: DATA, mesa: h.mesa + ` · Nível ${h.nivel.toLowerCase()}` };
  if (h.perguntas) m.perguntas = h.perguntas.map(({ detalhe: _, ...q }, i) => ({ ...q, pergunta: junta(h.perguntas[i]), comentario: com })); else { m.pergunta = junta(h); m.comentario = com; }
  B[h.nivel].push(m);
}
const novas = [], ord = []; for (let i = 0; ord.length < N && i < N; i++) for (const k in B) if (B[k][i]) ord.push(B[k][i]);
const { cinco } = await import("../../maos/cinco.js");
for (const m of ord) { cinco(m); fs.writeFileSync(path.join(RAIZ, "maos", m.id + ".json"), JSON.stringify(m, null, 1)); novas.push({ id: m.id, titulo: m.titulo, pergunta: (m.perguntas ? m.pergunta : m.pergunta.split("\n").slice(0, 2).join(" ")), nivel: m.nivel, data: DATA, rua: m.rua }); }
const cru = fs.readFileSync(LP, "utf8").replace(/\s*\]\s*$/, "");fs.writeFileSync(LP, cru + "," + novas.map((x) => "\n " + JSON.stringify(x)).join(",") + "\n]\n");JSON.parse(fs.readFileSync(LP, "utf8"));console.log("criadas", ord.length, Object.fromEntries(Object.entries(B).map(([k, v]) => [k, v.length])));ord.slice(0, 8).forEach((m) => console.log("-", m.nivel, "|", m.titulo));
