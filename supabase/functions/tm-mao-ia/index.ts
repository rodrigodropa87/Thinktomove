// Conte sua mão com IA: recebe a mão contada em texto (falada ou digitada)
// e devolve a mão no formato do replayer do site.
import { createClient } from "npm:@supabase/supabase-js@2.45.4";

const SITE = ["https://thinktomove.com.br", "https://www.thinktomove.com.br"];
const MODELO = Deno.env.get("TM_IA_MODELO") || "claude-haiku-5-5";
const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });

const POS: Record<number, string[]> = {
  2: ["BTN/SB", "BB"], 3: ["BTN", "SB", "BB"], 4: ["CO", "BTN", "SB", "BB"], 5: ["UTG", "CO", "BTN", "SB", "BB"],
  6: ["UTG", "HJ", "CO", "BTN", "SB", "BB"], 7: ["UTG", "MP", "HJ", "CO", "BTN", "SB", "BB"],
  8: ["UTG", "UTG+1", "MP", "HJ", "CO", "BTN", "SB", "BB"], 9: ["UTG", "UTG+1", "MP", "LJ", "HJ", "CO", "BTN", "SB", "BB"],
};
const ACTS = ["fold", "check", "call", "bet", "raise", "allin"];

function cors(req: Request) {
  const o = req.headers.get("origin") || "";
  return {
    "Access-Control-Allow-Origin": SITE.includes(o) ? o : SITE[0],
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}
const json = (req: Request, body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors(req), "Content-Type": "application/json" } });

const acao = {
  type: "object",
  properties: {
    pos: { type: "string", description: "Posição de quem agiu, exatamente como na lista de posições da mesa" },
    a: { type: "string", enum: ACTS },
    v: { type: "number", description: "Em bb. Para bet e raise: o TOTAL da aposta nessa rua (raise para X). Senão 0." },
  },
  required: ["pos", "a"],
};
const FERRAMENTA = {
  name: "montar_mao",
  description: "Monta a mão de poker contada pelo jogador no formato do replayer.",
  input_schema: {
    type: "object",
    properties: {
      jogadores: { type: "integer", minimum: 2, maximum: 9, description: "Jogadores na mesa (padrão 9 se não disser)" },
      hero: { type: "string", description: "Posição do jogador que conta a mão" },
      cartas_hero: { type: "string", description: "Ex.: 'Ah Kd'. Naipes: s espadas, h copas, d ouros, c paus. Se não disser o naipe, invente naipes diferentes e coerentes." },
      stack_padrao: { type: "number", description: "Stack em bb de quem não teve stack citado (padrão 25)" },
      stacks: { type: "array", items: { type: "object", properties: { pos: { type: "string" }, bb: { type: "number" } }, required: ["pos", "bb"] } },
      viloes: { type: "array", items: { type: "string" }, description: "Posições dos adversários que ficaram na mão depois do pré-flop ou foram até o fim" },
      cartas_viloes: { type: "array", items: { type: "object", properties: { pos: { type: "string" }, cartas: { type: "string" } }, required: ["pos", "cartas"] } },
      nicks: { type: "array", items: { type: "object", properties: { pos: { type: "string" }, nick: { type: "string" } }, required: ["pos", "nick"] } },
      ante: { type: "string", enum: ["nenhum", "bb", "todos"], description: "bb = big blind ante; todos = cada jogador paga ante" },
      ante_valor: { type: "number", description: "Valor do ante em bb (ex.: 1 para BB ante de 1 bb, 0.1 para ante de 10%)" },
      flop: { type: "string" }, turn: { type: "string" }, river: { type: "string" },
      pre: { type: "array", items: acao, description: "Ações do pré-flop em ordem, incluindo os folds de quem não entrou" },
      acoes_flop: { type: "array", items: acao }, acoes_turn: { type: "array", items: acao }, acoes_river: { type: "array", items: acao },
      titulo: { type: "string", description: "Título curto, ex.: 'AQ no UTG contra all-in do BB: foi standard?'" },
      duvida: { type: "string", description: "A dúvida do jogador, se ele disse" },
      leitura: { type: "string", description: "Leitura do vilão, se ele disse" },
      torneio: { type: "string", description: "Torneio/buy-in, se disse" },
      faltou: { type: "array", items: { type: "string" }, description: "O que ficou sem informação e foi suposto (curto, em português)" },
    },
    required: ["jogadores", "hero", "cartas_hero", "pre"],
  },
};

const SISTEMA = `Você monta mãos de poker (No-Limit Hold'em) contadas em português falado, às vezes com erros de transcrição de voz.
Use sempre a ferramenta montar_mao. Regras:
- Valores sempre em big blinds (bb). Se o jogador falar em fichas e disser o tamanho do blind, converta.
- Posições válidas por número de jogadores: ${Object.entries(POS).map(([n, p]) => n + ": " + p.join(", ")).join(" | ")}.
- "Eu", "hero", "minha mão" é o hero. Entenda gírias: shove/all-in, 3-bet, isolar, completar (call do SB), limp (call de 1 bb), dar mesa (check), pagar (call), largar (fold).
- No pré-flop, liste em ordem a ação de cada jogador desde o UTG, com fold de quem não entrou, até a ação fechar. Nas outras ruas, a ordem começa no SB.
- raise e bet: v é o total que o jogador colocou na rua (raise para 6 bb => v=6).
- Cartas: rank A K Q J T 9..2 + naipe s h d c. "Dez" é T. Não repita carta. Se faltar naipe, escolha naipes coerentes com o que foi dito (ex.: "suited" = mesmo naipe).
- Se disser o nome, sobrenome ou nick do vilão, coloque em "nicks" na posição dele (até 30 letras). A leitura do vilão vai em "leitura".
- Se contar as cartas que o vilão mostrou no showdown, coloque em "cartas_viloes".
- Não invente ações que não aconteceram. Se faltar informação, suponha o mais comum e diga em "faltou".`;

function cartas(s: unknown, max: number) {
  const t = String(s || "").replace(/10/g, "T");
  const out: string[] = [];
  const re = /([2-9tjqka])\s*([shdc])/gi;
  let m;
  while ((m = re.exec(t)) && out.length < max) out.push(m[1].toUpperCase() + m[2].toLowerCase());
  return out;
}

function converter(x: any) {
  const n = Math.min(9, Math.max(2, Math.round(+x.jogadores || 9)));
  const pos = POS[n];
  const idx = (p: unknown) => {
    const s = String(p || "").toUpperCase().replace(/\s/g, "");
    let i = pos.indexOf(s);
    if (i < 0 && n === 2 && (s === "BTN" || s === "SB")) i = 0;
    if (i < 0 && s === "UTG1") i = pos.indexOf("UTG+1");
    return i;
  };
  const hero = Math.max(0, idx(x.hero));
  const stk = +x.stack_padrao > 0 ? +x.stack_padrao : 25;
  const players = Array.from({ length: 9 }, () => ({ nick: "", stack: stk, cards: "" }));
  for (const s of x.stacks || []) { const i = idx(s.pos); if (i >= 0 && +s.bb > 0) players[i].stack = +s.bb; }
  for (const s of x.nicks || []) { const i = idx(s.pos); if (i >= 0) players[i].nick = String(s.nick || "").slice(0, 30); }
  players[hero].cards = cartas(x.cartas_hero, 2).join("");
  for (const s of x.cartas_viloes || []) { const i = idx(s.pos); if (i >= 0 && i !== hero) players[i].cards = cartas(s.cartas, 2).join(""); }
  const lista = (l: any[]) => (Array.isArray(l) ? l : []).map((a) => ({ p: idx(a.pos), a: String(a.a), v: +a.v || 0 }))
    .filter((a) => a.p >= 0 && ACTS.includes(a.a)).slice(0, 40);
  const acts = { pre: lista(x.pre), flop: lista(x.acoes_flop), turn: lista(x.acoes_turn), river: lista(x.acoes_river) };
  let vils = (x.viloes || []).map(idx).filter((i: number) => i >= 0 && i !== hero);
  if (!vils.length) {
    // quem não desistiu no pré-flop, além do hero
    const fold = new Set(acts.pre.filter((a) => a.a === "fold").map((a) => a.p));
    vils = [...new Set([...acts.pre, ...acts.flop].map((a) => a.p))].filter((i) => i !== hero && !fold.has(i));
  }
  vils = [...new Set(vils)].slice(0, 8) as number[];
  const anteTipo = ["nenhum", "bb", "todos"].includes(x.ante) ? x.ante : "nenhum";
  const H = {
    n, bbFichas: 0, anteTipo, ante: anteTipo === "nenhum" ? 0 : (+x.ante_valor || (anteTipo === "bb" ? 1 : 0.1)),
    players, hero, vils, vil: vils.length ? vils[0] : -1, ranges: {}, range: "",
    board: { flop: cartas(x.flop, 3).join(" "), turn: cartas(x.turn, 1).join(""), river: cartas(x.river, 1).join("") },
    acts,
  };
  return {
    mao: H,
    titulo: String(x.titulo || "").slice(0, 160),
    duvida: String(x.duvida || "").slice(0, 1500),
    leitura: String(x.leitura || "").slice(0, 800),
    torneio: String(x.torneio || "").slice(0, 120),
    faltou: (Array.isArray(x.faltou) ? x.faltou : []).map(String).slice(0, 6),
  };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  try {
    const token = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
    const { data: { user } } = await admin.auth.getUser(token);
    if (!user) return json(req, { erro: "login" }, 401);
    const body = await req.json().catch(() => ({}));
    const texto = String(body.texto || "").trim().slice(0, 4000);
    if (texto.length < 15) return json(req, { erro: "curto" }, 400);
    const chave = Deno.env.get("ANTHROPIC_API_KEY");
    if (!chave) return json(req, { erro: "sem_chave" }, 503);

    // 1ª mão grátis, plano Total à vontade, depois R$ 0,30 em TM Money por mão
    const { data: sit } = await admin.rpc("tm_mao_ia_situacao", { p_user: user.id });
    if (sit?.modo === "pago" && Number(sit.saldo) < Number(sit.preco)) return json(req, { erro: "saldo", preco: sit.preco, saldo: sit.saldo }, 402);

    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": chave, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({
        model: MODELO,
        max_tokens: 2000,
        system: SISTEMA,
        tools: [FERRAMENTA],
        tool_choice: { type: "tool", name: "montar_mao" },
        messages: [{ role: "user", content: "Mão contada pelo jogador:\n\n" + texto }],
      }),
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) { console.error("anthropic", r.status, JSON.stringify(data).slice(0, 500)); return json(req, { erro: "ia" }, 502); }
    const tool = (data.content || []).find((c: any) => c.type === "tool_use");
    if (!tool) return json(req, { erro: "ia" }, 502);
    const { data: cobranca, error: errCob } = await admin.rpc("tm_mao_ia_cobrar", { p_user: user.id, p_ref: crypto.randomUUID() });
    if (errCob) return json(req, { erro: "saldo" }, 402);
    const uso = data.usage || {};
    await admin.from("tm_ia_uso").insert({ user_id: user.id, tokens_in: uso.input_tokens || 0, tokens_out: uso.output_tokens || 0 });
    return json(req, { ...converter(tool.input), cobranca });
  } catch (e) {
    console.error(e);
    return json(req, { erro: "falha" }, 500);
  }
});
