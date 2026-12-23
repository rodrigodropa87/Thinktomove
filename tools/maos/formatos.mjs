// Quizzes por formato: node tools/maos/formatos.mjs AAAA-MM-DD QUANTAS_POR_FORMATO [formato]
// As contas ficam em maos/formatos-nucleo.js, que o pré-grind (pregrind.html) também usa.
// Grava maos/fx-*.json e acrescenta no fim de maos/lista.json com o campo "fmt".
import fs from "fs";import path from "path";import { fileURLToPath } from "url";
const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../.."), tmp = fs.mkdtempSync("/tmp/fx-");
for (const x of ["maos/formatos-nucleo.js", "supabase/functions/tm-prova-mod/gera.js"]) { fs.mkdirSync(path.join(tmp, path.dirname(x)), { recursive: true }); fs.copyFileSync(path.join(RAIZ, x), path.join(tmp, x)); }
fs.writeFileSync(path.join(tmp, "package.json"), '{"type":"module"}');
const { geraProva, FMT, curto, omaha, TIT, COM, junta, cls, ri } = await import(path.join(tmp, "maos/formatos-nucleo.js"));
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
    const { cinco } = await import("../../maos/cinco.js"); for (const m of H) { cinco(m); fs.writeFileSync(path.join(RAIZ, "maos", m.id + ".json"), JSON.stringify(m, null, 1)); novas.push({ id: m.id, titulo: m.titulo, pergunta: m.perguntas ? m.pergunta : m.pergunta.split("\n").slice(0, 2).join(" "), nivel: m.nivel, data: DATA, rua: m.rua, fmt: key }); }
    salva(novas.splice(0)); console.log(key, H.length, JSON.stringify(H.reduce((o, m) => { const k = m.nivel[0] + " " + m.rua; o[k] = (o[k] || 0) + 1; return o; }, {})));
  }
}
