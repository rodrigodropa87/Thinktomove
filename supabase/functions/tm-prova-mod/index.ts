// Prova de moderador: sorteia 20 perguntas e calcula a nota no servidor.
// Uma tentativa a cada 14 dias. A prova aberta vale por 24 horas.
const SITE = ["https://thinktomove.com.br", "https://www.thinktomove.com.br"];
const URL_SB = Deno.env.get("SUPABASE_URL")!;
const CHAVE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const DIA = 864e5, ESPERA = 14 * DIA, PRAZO = DIA;
const QUANTAS: [string, number][] = [["Médio", 7], ["Difícil", 7], ["Avançado", 6]];

const cors = (req: Request) => {
  const o = req.headers.get("origin") || "";
  return {
    "Access-Control-Allow-Origin": SITE.includes(o) ? o : SITE[0],
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin",
  };
};
const json = (req: Request, b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...cors(req), "Content-Type": "application/json" } });

async function rest(caminho: string, init: RequestInit = {}) {
  const r = await fetch(URL_SB + "/rest/v1/" + caminho, {
    ...init, headers: { apikey: CHAVE, Authorization: "Bearer " + CHAVE, "Content-Type": "application/json", Prefer: "return=representation", ...(init.headers || {}) },
  });
  const t = await r.text();
  if (!r.ok) throw new Error("banco " + r.status + " " + t.slice(0, 200));
  return t ? JSON.parse(t) : null;
}
const pega = async (arq: string) => {
  const r = await fetch(SITE[0] + "/maos/" + arq);
  if (!r.ok) throw new Error("mao " + arq + " " + r.status);
  return await r.json();
};
const sorte = (n: number) => crypto.getRandomValues(new Uint32Array(1))[0] % n;
const embaralha = <T>(a: T[]) => { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = sorte(i + 1); [x[i], x[j]] = [x[j], x[i]]; } return x; };
// deno-lint-ignore no-explicit-any
const perguntas = (h: any) => (h.perguntas?.length ? h.perguntas : [{ rua: h.rua, opcoes: h.opcoes || [] }]);

// deno-lint-ignore no-explicit-any
async function sorteia(evita: Set<string>): Promise<any[]> {
  const L = (await pega("lista.json")).filter((m: any) =>
    !/^(g\d|curso-)/.test(m.id) && /^[a-z0-9-]+$/i.test(m.id) && !m.oculta && m.rua !== "Mão famosa");
  const saida: any[] = [];
  for (const [nivel, n] of QUANTAS) {
    const C = embaralha(L.filter((m: any) => m.nivel === nivel));
    C.sort((a: any, b: any) => +evita.has(a.id) - +evita.has(b.id));
    let falta = n;
    for (let i = 0; i < C.length && falta > 0; i += 10) {
      const P = await Promise.all(C.slice(i, i + 10).map((m: any) => pega(m.id + ".json").catch(() => null)));
      for (const h of P) {
        if (!h || falta <= 0) continue;
        const q = perguntas(h);
        if (q.length > falta || q.some((x: any) => !(x.opcoes?.length > 1))) continue;
        saida.push({ id: h.id, q: q.length, nivel }); falta -= q.length;
      }
    }
    if (falta > 0) throw new Error("faltam maos " + nivel);
  }
  return embaralha(saida);
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: cors(req) });
  if (req.method !== "POST") return json(req, { erro: "metodo" }, 405);
  try {
    const aut = req.headers.get("authorization") || "";
    const u = await fetch(URL_SB + "/auth/v1/user", { headers: { apikey: CHAVE, Authorization: aut } });
    const user = u.ok ? await u.json() : null;
    if (!user?.id) return json(req, { erro: "login" }, 401);
    const uid: string = user.id;
    const corpo = await req.json().catch(() => ({}));
    const feitas = await rest(`tm_prova_mod?user_id=eq.${uid}&order=criado_em.desc&limit=5`);
    let ult = feitas[0] || null;
    const agora = Date.now();
    if (ult?.status === "aberta" && agora - Date.parse(ult.criado_em) > PRAZO) {
      await rest(`tm_prova_mod?id=eq.${ult.id}&status=eq.aberta`, { method: "PATCH", body: JSON.stringify({ status: "vencida" }) });
      ult = { ...ult, status: "vencida" };
    }
    const proxima = ult ? Date.parse(ult.criado_em) + ESPERA : 0;
    const resumo = (p: any) => p && p.status === "feita" ? { pontos: p.pontos, maximo: p.maximo, pct: p.pct, passou: p.passou, ruas: p.ruas } : null;
    const aberta = (p: any) => ({ prova: { id: p.id, maos: p.maos, ate: new Date(Date.parse(p.criado_em) + PRAZO).toISOString() } });

    if (corpo.acao === "ver") {
      return json(req, { ...(ult?.status === "aberta" ? aberta(ult) : {}), ultima: resumo(ult), vencida: ult?.status === "vencida",
        proxima: proxima > agora ? new Date(proxima).toISOString() : null, passou: feitas.some((p: any) => p.passou) });
    }
    if (corpo.acao === "comecar") {
      if (ult?.status === "aberta") return json(req, aberta(ult));
      if (proxima > agora) return json(req, { erro: "espera", proxima: new Date(proxima).toISOString() }, 409);
      const maos = await sorteia(new Set((ult?.maos || []).map((m: any) => m.id)));
      const [nova] = await rest("tm_prova_mod", { method: "POST", body: JSON.stringify({ user_id: uid, maos }) });
      return json(req, aberta(nova));
    }
    if (corpo.acao === "enviar") {
      if (ult?.status !== "aberta" || ult.id !== corpo.id) return json(req, { erro: "fechada" }, 409);
      const R = corpo.respostas || {}; let pontos = 0, maximo = 0; const ruas: Record<string, number[]> = {};
      const H = await Promise.all(ult.maos.map((m: any) => pega(m.id + ".json")));
      for (const h of H) {
        const r = Array.isArray(R[h.id]) ? R[h.id] : [];
        for (const [k, q] of perguntas(h).entries()) {
          const i = r[k];
          if (!Number.isInteger(i) || !q.opcoes[i]) return json(req, { erro: "incompleta" }, 400);
          const mx = Math.max(...q.opcoes.map((o: any) => +o[1])), v = Math.max(0, +q.opcoes[i][1] || 0);
          const rua = String(q.rua || h.rua || "Outras"); ruas[rua] ??= [0, 0]; ruas[rua][0] += v; ruas[rua][1] += mx; pontos += v; maximo += mx;
        }
      }
      const fim = await rest("rpc/tm_prova_mod_fecha", { method: "POST", body: JSON.stringify({ p_id: ult.id, p_user: uid, p_pontos: pontos, p_maximo: maximo, p_ruas: ruas }) });
      return json(req, { resultado: fim, proxima: new Date(proxima).toISOString() });
    }
    return json(req, { erro: "acao" }, 400);
  } catch (e) {
    console.error(String(e));
    return json(req, { erro: "falha" }, 500);
  }
});
