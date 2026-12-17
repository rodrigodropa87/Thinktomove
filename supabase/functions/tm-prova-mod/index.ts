// Avaliação de moderador: cria 20 perguntas novas para cada prova e calcula a nota no servidor.
// As respostas ficam em tm_mod_maos (sem leitura pública). O navegador recebe só as opções.
// Uma tentativa a cada 14 dias. A prova aberta vale por 24 horas.
import { geraProva } from "./gera.js";
const SITE = ["https://thinktomove.com.br", "https://www.thinktomove.com.br"];
const URL_SB = Deno.env.get("SUPABASE_URL")!;
const CHAVE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const DIA = 864e5, ESPERA = 14 * DIA, PRAZO = DIA;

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
// deno-lint-ignore no-explicit-any
const perguntas = (h: any) => (h.perguntas?.length ? h.perguntas : [{ rua: h.rua, opcoes: h.opcoes || [] }]);

// deno-lint-ignore no-explicit-any
const carrega = async (maos: any[]) => {
  const L = await rest(`tm_mod_maos?select=id,dados&id=in.(${maos.map((m) => m.id).join(",")})`);
  // deno-lint-ignore no-explicit-any
  const M = new Map(L.map((x: any) => [x.id, x.dados]));
  return maos.map((m) => { const d = M.get(m.id); if (!d) throw new Error("falta " + m.id); return d; });
};
// deno-lint-ignore no-explicit-any
const limpa = (h: any) => { const s = ({ detalhe: _, ...q }: any) => ({ ...q, opcoes: q.opcoes.map((o: any) => [o[0], 0, ""]) }); return h.perguntas ? { ...h, perguntas: h.perguntas.map(s) } : s(h); };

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
    const admin = (await rest(`admins?select=user_id&user_id=eq.${uid}`)).length > 0; // a equipe pode testar sem esperar
    const proxima = ult && !admin ? Date.parse(ult.criado_em) + ESPERA : 0;
    const resumo = (p: any) => p && p.status === "feita" ? { pontos: p.pontos, maximo: p.maximo, pct: p.pct, passou: p.passou, ruas: p.ruas } : null;
    const aberta = async (p: any) => ({ prova: { id: p.id, maos: (await carrega(p.maos)).map((h: any, i: number) => ({ ...p.maos[i], dados: limpa(h) })), ate: new Date(Date.parse(p.criado_em) + PRAZO).toISOString() } });

    if (corpo.acao === "ver") {
      const rev = ult?.status === "feita" && ult.respostas ? { id: ult.id, revisao: await carrega(ult.maos), R: ult.respostas } : {};
      return json(req, { ...(ult?.status === "aberta" ? await aberta(ult) : {}), ...rev, ultima: resumo(ult), vencida: ult?.status === "vencida",
        proxima: proxima > agora ? new Date(proxima).toISOString() : null, passou: feitas.some((p: any) => p.passou) });
    }
    if (corpo.acao === "comecar") {
      if (ult?.status === "aberta") return json(req, await aberta(ult));
      if (proxima > agora) return json(req, { erro: "espera", proxima: new Date(proxima).toISOString() }, 409);
      // deno-lint-ignore no-explicit-any
      const novas: any[] = geraProva();
      const linhas = novas.map((h) => ({ id: h.id, nivel: h.nivel, q: perguntas(h).length, dados: h }));
      await rest("tm_mod_maos", { method: "POST", body: JSON.stringify(linhas), headers: { Prefer: "return=minimal" } });
      const maos = linhas.map(({ id, nivel, q }) => ({ id, nivel, q }));
      const [nova] = await rest("tm_prova_mod", { method: "POST", body: JSON.stringify({ user_id: uid, maos }) });
      return json(req, await aberta(nova));
    }
    if (corpo.acao === "enviar") {
      if (ult?.status !== "aberta" || ult.id !== corpo.id) return json(req, { erro: "fechada" }, 409);
      const R = corpo.respostas || {}; let pontos = 0, maximo = 0; const ruas: Record<string, number[]> = {};
      const H = await carrega(ult.maos), limpas: Record<string, number[]> = {};
      for (const h of H) {
        const r = Array.isArray(R[h.id]) ? R[h.id] : [];
        for (const [k, q] of perguntas(h).entries()) {
          const i = r[k];
          if (!Number.isInteger(i) || (i !== -1 && !q.opcoes[i])) return json(req, { erro: "incompleta" }, 400);
          (limpas[h.id] ??= [])[k] = i;
          const mx = Math.max(...q.opcoes.map((o: any) => +o[1])), v = i === -1 ? 0 : Math.max(0, +q.opcoes[i][1] || 0);
          const rua = String(q.rua || h.rua || "Outras"); ruas[rua] ??= [0, 0]; ruas[rua][0] += v; ruas[rua][1] += mx; pontos += v; maximo += mx;
        }
      }
      await rest(`tm_prova_mod?id=eq.${ult.id}&status=eq.aberta`, { method: "PATCH", body: JSON.stringify({ respostas: limpas }) });
      const fim = await rest("rpc/tm_prova_mod_fecha", { method: "POST", body: JSON.stringify({ p_id: ult.id, p_user: uid, p_pontos: pontos, p_maximo: maximo, p_ruas: ruas }) });
      return json(req, { resultado: fim, revisao: H, proxima: proxima > agora ? new Date(proxima).toISOString() : null });
    }
    return json(req, { erro: "acao" }, 400);
  } catch (e) {
    console.error(String(e));
    return json(req, { erro: "falha" }, 500);
  }
});
